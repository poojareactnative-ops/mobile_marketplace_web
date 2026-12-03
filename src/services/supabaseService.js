/**
 * Supabase Live Service Layer
 * Fully dynamic — communicates directly with Supabase PostgreSQL
 */

import { supabase, supabaseRest, SUPABASE_URL, SUPABASE_ANON_KEY } from '../lib/supabase.js';
import { notificationService } from './notificationService.js';

export const supabaseService = {
  // 1. Fetch Repair Jobs
  async getRepairJobs(filter = {}) {
    let endpoint = 'repair_jobs?select=*&order=created_at.desc';
    if (filter.adminId) endpoint += `&admin_id=eq.${filter.adminId}`;
    if (filter.sellerId) endpoint += `&seller_id=eq.${filter.sellerId}`;
    if (filter.status) endpoint += `&status=eq.${filter.status}`;

    const data = await supabaseRest(endpoint);
    return Array.isArray(data) ? data : [];
  },

  // 2. Create Repair Referral by Seller or Admin Walk-In
  async createRepairReferral(referralData) {
    // Generate sequential or random ticket code
    const ticketCode = `REP-${Math.floor(1000 + Math.random() * 9000)}`;

    const rawImages = Array.isArray(referralData.images)
      ? referralData.images.filter(Boolean)
      : referralData.image_url
        ? [referralData.image_url]
        : [];
    const primaryImageUrl = rawImages[0] || referralData.image_url || null;

    // Resolve assigned Workshop / Admin Phone for WhatsApp alerts
    let adminPhone = referralData.adminPhone || null;
    let shopName = referralData.shopName || null;
    if (!adminPhone && referralData.shopId) {
      const s = await supabaseRest(`shops?id=eq.${referralData.shopId}&select=phone,name`);
      if (Array.isArray(s) && s[0]) {
        adminPhone = s[0].phone || null;
        if (!shopName) shopName = s[0].name;
      }
    }
    if (!adminPhone && referralData.adminId) {
      const p = await supabaseRest(`profiles?id=eq.${referralData.adminId}&select=phone,name`);
      if (Array.isArray(p) && p[0]) {
        adminPhone = p[0].phone || null;
      }
    }

    const newJob = {
      ticket_id: ticketCode,
      admin_id: referralData.adminId || null,
      shop_id: referralData.shopId || null,
      seller_id: referralData.sellerId || null,
      seller_name: referralData.sellerName || null,
      customer_name: referralData.customerName,
      customer_phone: referralData.customerPhone,
      device_brand: referralData.deviceBrand,
      device_model: referralData.deviceModel,
      problem_description: referralData.problemDescription,
      status: 'PENDING_APPROVAL',
      estimated_cost: Number(referralData.estimatedCost || 0),
      final_amount: 0,
      seller_commission_percent: 2.0,
      seller_commission_amount: 0,
      admin_remaining_amount: 0,
      commission_status: 'NOT_APPLICABLE',
      image_url: primaryImageUrl,
      images: rawImages,
      notes: referralData.notes || null,
    };

    const res = await supabaseRest('repair_jobs', {
      method: 'POST',
      body: newJob,
    });

    // Trigger Admin in-app notification alert
    try {
      await notificationService.addNotificationAlert({
        type: 'NEW_REPAIR_REFERRAL',
        title: `🚨 New Repair Referral (${ticketCode})`,
        message: `${newJob.seller_name || 'Partner Seller'} referred ${newJob.customer_name}'s ${newJob.device_brand} ${newJob.device_model}. Issue: ${newJob.problem_description}.`,
        recipientRole: 'ADMIN',
      });
    } catch (e) {
      console.warn('Notification dispatch warning:', e.message);
    }

    const saved = Array.isArray(res) && res[0] ? res[0] : newJob;
    return {
      ...saved,
      images: Array.isArray(saved.images) ? saved.images : rawImages,
      image_url: saved.image_url || primaryImageUrl,
      admin_phone: adminPhone,
      shop_name: shopName,
    };
  },

  // 3. Admin updates repair status
  async updateRepairStatus(jobId, status) {
    const res = await supabaseRest(`repair_jobs?id=eq.${jobId}`, {
      method: 'PATCH',
      body: { status, updated_at: new Date().toISOString() },
    });
    return Array.isArray(res) && res[0] ? res[0] : { id: jobId, status };
  },

  // 4. Admin completes repair & calculates realistic 3-Way Split: 2% Seller, 1% Platform Tech Fee, 97% Workshop
  async completeRepairJob(jobId, finalAmount, notes = '') {
    const amount = Number(finalAmount);

    // 1. Fetch current job to get seller & shop info
    let currentJob = null;
    try {
      const existing = await supabaseRest(`repair_jobs?id=eq.${jobId}&select=*`);
      if (Array.isArray(existing) && existing[0]) {
        currentJob = existing[0];
      }
    } catch (e) {
      // ignore
    }

    const hasSeller = !!(currentJob && currentJob.seller_id);
    const sellerCommission = hasSeller ? Math.round(amount * 0.02) : 0;
    const platformFee = Math.round(amount * 0.01); // 1% SmartFix Technology Fee
    const adminRemaining = amount - sellerCommission - platformFee;

    const updates = {
      final_amount: amount,
      seller_commission_amount: sellerCommission,
      platform_fee_percent: 1.0,
      platform_fee_amount: platformFee,
      admin_remaining_amount: adminRemaining,
      status: 'COMPLETED',
      commission_status: hasSeller ? 'PENDING' : 'NOT_APPLICABLE',
      notes: notes || currentJob?.notes || '',
      updated_at: new Date().toISOString(),
    };

    // 2. Update repair job directly in Supabase
    await supabaseRest(`repair_jobs?id=eq.${jobId}`, {
      method: 'PATCH',
      body: updates,
    });

    // 3. Insert into repair_commissions ledger if job was referred by a seller
    if (hasSeller) {
      await supabaseRest('repair_commissions', {
        method: 'POST',
        body: {
          repair_job_id: jobId,
          ticket_id: currentJob.ticket_id,
          shop_id: currentJob.shop_id || null,
          admin_id: currentJob.admin_id || null,
          seller_id: currentJob.seller_id,
          seller_name: currentJob.seller_name || 'Seller',
          final_repair_amount: amount,
          commission_percent: 2.0,
          commission_amount: sellerCommission,
          status: 'PENDING',
        },
      });
    }

    // 4. Notify Super Admin of 1% Platform Tech Fee Accrual
    try {
      await notificationService.addNotificationAlert({
        type: 'PLATFORM_FEE_COLLECTED',
        title: `₹${platformFee} Platform Fee Accrued`,
        message: `1% platform convenience fee (₹${platformFee}) earned on completed ticket ${currentJob?.ticket_id || jobId} (Bill: ₹${amount}).`,
        recipientRole: 'SUPER_ADMIN',
      });
    } catch (e) { }

    return { jobId, finalAmount: amount, sellerCommission, platformFee, adminRemaining };
  },

  // 5. Admin pays 2% commission to Seller
  async paySellerCommission(commissionId, paymentReference) {
    const updates = {
      status: 'PAID',
      payment_reference: paymentReference || `UPI-${Math.floor(100000 + Math.random() * 900000)}`,
      paid_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    const res = await supabaseRest(`repair_commissions?id=eq.${commissionId}`, {
      method: 'PATCH',
      body: updates,
    });

    // Also update associated repair_job commission_status to PAID
    if (Array.isArray(res) && res[0] && res[0].repair_job_id) {
      try {
        await supabaseRest(`repair_jobs?id=eq.${res[0].repair_job_id}`, {
          method: 'PATCH',
          body: { commission_status: 'PAID', paid_at: updates.paid_at },
        });
      } catch (e) {
        // ignore
      }
    }

    return Array.isArray(res) && res[0] ? res[0] : updates;
  },

  // 5.1 Admin Batch Settles 2% Commissions for a Partner Seller via UPI
  async batchPaySellerCommissions({ commissionIds, sellerId, paymentReference, upiId, adminUser }) {
    if (!commissionIds || commissionIds.length === 0) {
      throw new Error('No pending commissions selected for batch settlement.');
    }

    const ref = paymentReference?.trim() || `UPI-BATCH-${Math.floor(100000 + Math.random() * 900000)}`;
    const now = new Date().toISOString();
    const updates = {
      status: 'PAID',
      payment_reference: ref,
      paid_at: now,
      updated_at: now,
    };

    const idFilter = `(${commissionIds.join(',')})`;
    const res = await supabaseRest(`repair_commissions?id=in.${idFilter}`, {
      method: 'PATCH',
      body: updates,
    });
    const updatedRows = Array.isArray(res) ? res : [];

    // Also update associated repair_jobs commission_status to PAID in batch
    const jobIds = [...new Set(updatedRows.map((item) => item.repair_job_id).filter(Boolean))];
    if (jobIds.length > 0) {
      await supabaseRest(`repair_jobs?id=in.(${jobIds.join(',')})`, {
        method: 'PATCH',
        body: { commission_status: 'PAID', paid_at: now },
      });
    }

    const totalAmount = updatedRows.reduce((sum, r) => sum + Number(r.commission_amount || 0), 0);

    // Notify Partner Seller
    try {
      const sellerName = updatedRows[0]?.seller_name || 'Partner Store';
      await notificationService.addNotificationAlert({
        type: 'COMMISSION_PAID',
        title: `₹${totalAmount} Commission Settled via UPI`,
        message: `${adminUser?.name || 'Workshop Hub'} batch-settled ${commissionIds.length} referral commissions (Total: ₹${totalAmount}) to ${upiId || 'your UPI'}. UTR/Ref: ${ref}`,
        recipientRole: 'SELLER',
        recipientId: sellerId,
      });
    } catch (e) { }

    return {
      success: true,
      settledCount: commissionIds.length,
      totalAmount,
      paymentReference: ref,
      updatedRows,
    };
  },

  // 6. Get Commissions Ledger & Summaries
  async getCommissions(filter = {}) {
    let endpoint = 'repair_commissions?select=*&order=created_at.desc';
    if (filter.adminId) endpoint += `&admin_id=eq.${filter.adminId}`;
    if (filter.sellerId) endpoint += `&seller_id=eq.${filter.sellerId}`;

    let list = [];
    try {
      const data = await supabaseRest(endpoint);
      list = Array.isArray(data) ? data : [];
    } catch (e) {
      console.error('Supabase getCommissions error:', e.message);
      list = [];
    }

    const totalCommission = list.reduce((acc, c) => acc + Number(c.commission_amount || 0), 0);
    const paidCommission = list.filter(c => c.status === 'PAID').reduce((acc, c) => acc + Number(c.commission_amount || 0), 0);
    const pendingCommission = list.filter(c => c.status === 'PENDING').reduce((acc, c) => acc + Number(c.commission_amount || 0), 0);

    return {
      data: list,
      summary: {
        totalCommission,
        paidCommission,
        pendingCommission,
        totalJobs: list.length,
      },
    };
  },

  // 7. Track Repair by Ticket ID (Public / Customer / Seller)
  async trackRepair(ticketId) {
    if (!ticketId) throw new Error('Please enter a ticket code');
    // Normalize en-dash, em-dash, minus signs, whitespace, and uppercase
    const cleanId = String(ticketId).trim().replace(/[\u2010-\u2015\u2212]/g, '-').toUpperCase();
    const fullId = cleanId.startsWith('REP-') ? cleanId : `REP-${cleanId}`;

    let data = null;
    try {
      data = await supabaseRest(`repair_jobs?ticket_id=eq.${encodeURIComponent(cleanId)}&select=*`);
      if (Array.isArray(data) && data[0]) return data[0];
    } catch (e) {
      // ignore
    }

    // Try with fullId if cleanId didn't have REP- prefix
    if (fullId !== cleanId) {
      try {
        data = await supabaseRest(`repair_jobs?ticket_id=eq.${encodeURIComponent(fullId)}&select=*`);
        if (Array.isArray(data) && data[0]) return data[0];
      } catch (e) {
        // ignore
      }
    }

    throw new Error(`No repair ticket found matching '${ticketId}'`);
  },

  // Alias for trackRepair
  async trackTicket(ticketId) {
    return this.trackRepair(ticketId);
  },

  // 8. Super Admin Platform Overview
  async getPlatformOverview() {
    try {
      const [shops, profiles, jobs, commissions] = await Promise.all([
        supabaseRest('shops?select=id'),
        supabaseRest('profiles?select=id,role'),
        supabaseRest('repair_jobs?select=id,status,final_amount'),
        supabaseRest('repair_commissions?select=id,status,commission_amount'),
      ]);

      const shopsList = Array.isArray(shops) ? shops : [];
      const profilesList = Array.isArray(profiles) ? profiles : [];
      const jobsList = Array.isArray(jobs) ? jobs : [];
      const commList = Array.isArray(commissions) ? commissions : [];

      const totalRepairVolume = jobsList
        .filter(j => j.status === 'COMPLETED')
        .reduce((acc, j) => acc + Number(j.final_amount || 0), 0);

      const totalPlatformRevenue = Math.round(totalRepairVolume * 0.01);

      const totalCommissionPaid = commList
        .filter(c => c.status === 'PAID')
        .reduce((acc, c) => acc + Number(c.commission_amount || 0), 0);

      const totalCommissionPending = commList
        .filter(c => c.status === 'PENDING')
        .reduce((acc, c) => acc + Number(c.commission_amount || 0), 0);

      return {
        stats: {
          totalShops: shopsList.length,
          totalSellers: profilesList.filter(p => p.role === 'SELLER').length,
          totalAdmins: profilesList.filter(p => p.role === 'ADMIN').length,
          totalRepairJobs: jobsList.length,
          completedRepairs: jobsList.filter(j => j.status === 'COMPLETED').length,
          totalRepairVolume,
          totalPlatformRevenue,
          totalCommissionPaid,
          totalCommissionPending,
        },
        supabaseUrl: SUPABASE_URL,
      };
    } catch (e) {
      return {
        stats: {
          totalShops: 0,
          totalSellers: 0,
          totalAdmins: 0,
          totalRepairJobs: 0,
          completedRepairs: 0,
          totalRepairVolume: 0,
          totalPlatformRevenue: 0,
          totalCommissionPaid: 0,
          totalCommissionPending: 0,
        },
        supabaseUrl: SUPABASE_URL,
      };
    }
  },

  // 8.5 Seller Password Store & Default Password Management (100% Database-Driven)
  async getSellerPasswordInfo(email) {
    const cleanEmail = String(email || '').trim().toLowerCase();
    if (!cleanEmail) {
      return { password: null, isDefault: false, lastUpdated: null };
    }
    const data = await supabaseRest(
      `profiles?email=eq.${encodeURIComponent(cleanEmail)}&select=password,is_default_password`
    );
    if (Array.isArray(data) && data[0]) {
      return {
        password: data[0].password || null,
        isDefault: Boolean(data[0].is_default_password),
        lastUpdated: null,
      };
    }
    return { password: null, isDefault: false, lastUpdated: null };
  },

  async updateSellerPassword(email, currentPassword, newPassword) {
    const cleanEmail = String(email || '').trim().toLowerCase();
    if (!cleanEmail) throw new Error('Seller email is required.');
    if (!newPassword || newPassword.length < 6) {
      throw new Error('New password must be at least 6 characters long.');
    }
    if (newPassword === 'Seller@123') {
      throw new Error('Please choose a new custom password different from the system default "Seller@123".');
    }

    // Verify current password from database
    const profiles = await supabaseRest(`profiles?email=eq.${encodeURIComponent(cleanEmail)}&select=password`);
    const existing = Array.isArray(profiles) && profiles[0] ? profiles[0] : null;
    if (existing?.password && currentPassword && existing.password !== currentPassword) {
      throw new Error('Current password does not match. Please verify your current credentials.');
    }

    // Update directly in Supabase profiles
    await supabaseRest(`profiles?email=eq.${encodeURIComponent(cleanEmail)}`, {
      method: 'PATCH',
      body: {
        password: newPassword,
        is_default_password: false,
        updated_at: new Date().toISOString(),
      },
    });

    return {
      success: true,
      message: 'Password updated successfully in database! Your account is now secured.',
    };
  },

  // 9. Authentication: Login
  async login(email, password) {
    const cleanEmail = String(email || '').trim().toLowerCase();
    if (!cleanEmail || !password) {
      throw new Error('Email and password are required.');
    }

    if (cleanEmail === 'superadmin@smartfix.com' || cleanEmail === 'superadmin') {
      throw new Error('Super Admin must sign in through the Protected Super Admin Portal.');
    }

    const data = await supabaseRest(`profiles?email=eq.${encodeURIComponent(cleanEmail)}&select=*`);
    if (Array.isArray(data) && data[0]) {
      const user = data[0];

      // Verify password strictly against database record
      if (user.password !== password) {
        throw new Error('Incorrect password. Please verify your credentials.');
      }

      let shopName = user.shop_name || '';
      let shopId = user.shop_id || null;

      if (user.role === 'SUPER_ADMIN') {
        return {
          id: user.id,
          name: user.name || 'Platform Super Admin',
          email: user.email,
          role: 'SUPER_ADMIN',
          phone: user.phone || '',
          shopName: 'SmartFix Network Headquarters',
          shopId: null,
          adminId: null,
        };
      }

      // If ADMIN, fetch their owned repair shop
      let adminStatus = user.status || 'ACTIVE';
      if (user.role === 'ADMIN') {
        const ownedShops = await supabaseRest(`shops?owner_id=eq.${user.id}&select=id,name`);
        if (Array.isArray(ownedShops) && ownedShops[0]) {
          shopId = ownedShops[0].id;
          shopName = ownedShops[0].name;
        }
      }

      // If SELLER, fetch their assigned partner repair shop name
      let isDefaultPassword = false;
      if (user.role === 'SELLER') {
        if (user.admin_id) {
          const adminShop = await supabaseRest(`shops?owner_id=eq.${user.admin_id}&select=id,name`);
          if (Array.isArray(adminShop) && adminShop[0]) {
            shopId = adminShop[0].id;
            shopName = adminShop[0].name;
          }
        }
        isDefaultPassword = Boolean(user.is_default_password);
      }

      return {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        phone: user.phone || '',
        status: user.status || adminStatus,
        shopName,
        shopId,
        adminId: user.admin_id || null,
        isDefaultPassword,
      };
    }

    throw new Error('Account not found with this email. Please register first or contact your shop Admin.');
  },

  // 9b. Dedicated Super Admin Authentication
  async superAdminLogin(email, password) {
    const cleanEmail = String(email || '').trim().toLowerCase();

    if (!cleanEmail) {
      throw new Error('Please enter the Super Admin identity email.');
    }

    if (!password) {
      throw new Error('Please enter the Super Admin password.');
    }

    const data = await supabaseRest(`profiles?email=eq.${encodeURIComponent(cleanEmail)}&select=*`);
    const profile = Array.isArray(data) && data[0] ? data[0] : null;

    if (!profile) {
      throw new Error('Super Admin authorization failed: Account not found in database.');
    }

    if (profile.role !== 'SUPER_ADMIN') {
      throw new Error(
        `Security Violation: Account "${cleanEmail}" does not possess Super Admin governance privileges (Current Role: ${profile.role}).`
      );
    }

    if (profile.password !== password) {
      throw new Error('Incorrect Super Admin password. Please verify your master credentials.');
    }

    return {
      id: profile.id,
      name: profile.name || 'Master Platform Super Admin',
      email: profile.email,
      role: 'SUPER_ADMIN',
      phone: profile.phone || '',
      shopName: 'SmartFix Network Headquarters',
      shopId: null,
      adminId: null,
    };
  },

  // Helper: Create Super Admin Account explicitly
  async createSuperAdminAccount(details = {}) {
    const email = String(details.email || '').toLowerCase().trim();
    if (!email || !details.password) {
      throw new Error('Super Admin email and password are required.');
    }
    const adminRecord = {
      email,
      password: details.password,
      name: details.name || 'Master Platform Super Admin',
      phone: details.phone || '',
      role: 'SUPER_ADMIN',
      status: 'ACTIVE',
      is_default_password: false,
    };

    const res = await supabaseRest('profiles', {
      method: 'POST',
      body: adminRecord,
    });
    return Array.isArray(res) && res[0] ? res[0] : adminRecord;
  },

  // 10. Public Authentication: Register (Repair Shop Admins only)
  async register(userData) {
    const cleanEmail = String(userData.email || '').trim().toLowerCase();

    // Business Rule: Customers do not register (they track repairs directly at /track)
    if (userData.role === 'CUSTOMER') {
      throw new Error('Customer registration is disabled. Customers do not need an account and can track repairs directly at /track using their ticket ID.');
    }

    // Business Rule: Sellers cannot self-register directly
    if (userData.role === 'SELLER') {
      throw new Error('Accessory Sellers cannot self-register. A registered Repair Shop Admin must onboard you to partner with their shop.');
    }

    if (userData.role !== 'ADMIN') {
      throw new Error('Public registration is restricted to Repair Shop Admins only.');
    }

    // Check if user already exists
    try {
      const existing = await supabaseRest(`profiles?email=eq.${encodeURIComponent(cleanEmail)}&select=id`);
      if (Array.isArray(existing) && existing.length > 0) {
        throw new Error('An account with this email already exists. Please log in.');
      }
    } catch (e) {
      if (e.message && e.message.includes('already exists')) throw e;
    }

    const newUser = {
      email: cleanEmail,
      password: userData.password || null,
      name: userData.name || cleanEmail.split('@')[0],
      phone: userData.phone || '',
      role: 'ADMIN',
      status: 'PENDING',
      is_default_password: false,
    };

    const res = await supabaseRest('profiles', {
      method: 'POST',
      body: newUser,
    });

    const createdUser = Array.isArray(res) && res[0] ? res[0] : newUser;

    // If role is ADMIN and shop name provided, create shop record in Supabase
    if (createdUser.role === 'ADMIN' && userData.shopName) {
      try {
        const shopRes = await supabaseRest('shops', {
          method: 'POST',
          body: {
            owner_id: createdUser.id,
            name: userData.shopName,
            address: userData.shopAddress || 'Local Address',
            phone: createdUser.phone || '',
            is_verified: true,
          },
        });
        if (Array.isArray(shopRes) && shopRes[0]) {
          createdUser.shopId = shopRes[0].id;
          createdUser.shopName = shopRes[0].name;
          // Update profile with shop_id
          await supabaseRest(`profiles?id=eq.${createdUser.id}`, {
            method: 'PATCH',
            body: { shop_id: shopRes[0].id },
          });
        }
      } catch (err) {
        console.warn('Shop creation notice:', err.message);
      }
    }

    // Alert Super Admin of new workshop user registration awaiting verification
    try {
      const shopDisplayName = userData.shopName || createdUser.shopName || 'New Repair Hub';
      await notificationService.addNotificationAlert({
        type: 'NEW_USER_REGISTRATION',
        title: `New Workshop Registered: ${shopDisplayName}`,
        message: `${createdUser.name} registered repair workshop "${shopDisplayName}" (${cleanEmail}, Phone: ${createdUser.phone || 'N/A'}). Awaiting Super Admin review and approval.`,
        recipientRole: 'SUPER_ADMIN',
      });
    } catch (notifErr) {
      console.warn('Super Admin registration alert notice:', notifErr.message);
    }

    return createdUser;
  },

  // 11. Admin & Super Admin Onboard Seller Partner
  async onboardSeller(sellerData, actingUser) {
    if (!actingUser || (actingUser.role !== 'ADMIN' && actingUser.role !== 'SUPER_ADMIN')) {
      throw new Error('Only registered Repair Shop Admins or Super Admins can onboard partner sellers.');
    }

    const cleanEmail = String(sellerData.email || '').trim().toLowerCase();
    if (!cleanEmail) {
      throw new Error('Seller login email is required.');
    }

    // Determine target admin_id and shop_id
    // If Super Admin provided adminId/shopId, use those; otherwise use actingUser's
    const targetAdminId = sellerData.adminId || (actingUser.role === 'ADMIN' ? actingUser.id : null);
    const targetShopId = sellerData.shopId || (actingUser.role === 'ADMIN' ? actingUser.shopId : null);

    if (!targetAdminId && actingUser.role === 'SUPER_ADMIN') {
      throw new Error('Please select an assigned Repair Shop Admin for this seller.');
    }

    // Check if seller already exists
    const existing = await supabaseRest(`profiles?email=eq.${encodeURIComponent(cleanEmail)}&select=id`);
    if (Array.isArray(existing) && existing.length > 0) {
      throw new Error(`A user with email "${cleanEmail}" is already registered on the platform.`);
    }

    const initialPassword = sellerData.password || 'Seller@123';
    const newSeller = {
      email: cleanEmail,
      password: initialPassword,
      name: sellerData.name?.trim() || cleanEmail.split('@')[0],
      phone: sellerData.phone || '',
      role: 'SELLER',
      admin_id: targetAdminId,
      shop_id: targetShopId,
      status: 'ACTIVE',
      is_default_password: true,
    };

    const res = await supabaseRest('profiles', {
      method: 'POST',
      body: newSeller,
    });

    const created = Array.isArray(res) && res[0] ? res[0] : newSeller;
    created.shopName = sellerData.shopName || `${created.name} Accessories`;
    return created;
  },

  // 12. Fetch All Affiliated Sellers for an Admin
  async getAffiliatedSellers(adminId) {
    if (!adminId) return [];
    try {
      const sellers = await supabaseRest(`profiles?role=eq.SELLER&admin_id=eq.${adminId}&select=*&order=created_at.desc`);
      const list = Array.isArray(sellers) ? sellers : [];
      return list.map((s) => ({
        ...s,
        status: s.status || 'ACTIVE',
        verification_status: 'ACTIVE',
      }));
    } catch (e) {
      console.warn('getAffiliatedSellers notice:', e.message);
      return [];
    }
  },

  // 12.5 Fetch All Registered Shops (Live from Supabase)
  async getShops() {
    try {
      const shops = await supabaseRest('shops?select=*&order=created_at.desc');
      return Array.isArray(shops) ? shops : [];
    } catch (e) {
      console.error('Supabase getShops error:', e.message);
      return [];
    }
  },

  async getShopById(shopId) {
    if (!shopId) return null;
    try {
      const data = await supabaseRest(`shops?id=eq.${shopId}&select=*`);
      return Array.isArray(data) && data[0] ? data[0] : null;
    } catch (e) {
      return null;
    }
  },

  async getProfileById(profileId) {
    if (!profileId) return null;
    try {
      const data = await supabaseRest(`profiles?id=eq.${profileId}&select=*`);
      return Array.isArray(data) && data[0] ? data[0] : null;
    } catch (e) {
      return null;
    }
  },

  // 12.6 Fetch All Registered Accessory Sellers (Super Admin) with Admin & Shop Attribution
  async getAllSellers() {
    try {
      const [sellers, admins, shops] = await Promise.all([
        supabaseRest('profiles?role=eq.SELLER&select=*&order=created_at.desc'),
        supabaseRest('profiles?role=eq.ADMIN&select=id,name,email,phone'),
        supabaseRest('shops?select=id,name,owner_id'),
      ]);

      const adminMap = {};
      (Array.isArray(admins) ? admins : []).forEach((a) => {
        adminMap[a.id] = a;
      });

      const shopMap = {};
      (Array.isArray(shops) ? shops : []).forEach((s) => {
        shopMap[s.id] = s;
        if (s.owner_id) shopMap[s.owner_id] = s;
      });

      return (Array.isArray(sellers) ? sellers : []).map((se) => {
        const assignedAdmin = se.admin_id ? adminMap[se.admin_id] : null;
        const assignedShop = (se.shop_id && shopMap[se.shop_id]) || (se.admin_id && shopMap[se.admin_id]) || null;
        return {
          ...se,
          status: se.status || 'ACTIVE',
          verification_status: 'ACTIVE',
          assignedAdminName: assignedAdmin?.name || 'Assigned Admin',
          assignedAdminEmail: assignedAdmin?.email || '',
          shop_name: assignedShop?.name || se.shop_name || 'Partner Repair Hub',
        };
      });
    } catch (e) {
      console.warn('getAllSellers notice:', e.message);
      return [];
    }
  },

  // 12.7 Fetch All Registered Repair Shop Admins (with their assigned shops & approval status)
  async getAllAdmins() {
    try {
      const [admins, shops, jobs] = await Promise.all([
        supabaseRest('profiles?role=eq.ADMIN&select=*&order=created_at.desc'),
        supabaseRest('shops?select=*'),
        supabaseRest('repair_jobs?select=id,admin_id,shop_id,status,final_amount,seller_commission_amount,admin_remaining_amount'),
      ]);

      const shopsList = Array.isArray(shops) ? shops : [];
      const adminsList = Array.isArray(admins) ? admins : [];
      const jobsList = Array.isArray(jobs) ? jobs : [];

      const shopByOwner = {};
      shopsList.forEach((s) => {
        if (s.owner_id) shopByOwner[s.owner_id] = s;
      });

      return adminsList.map((admin) => {
        const ownedShop = shopByOwner[admin.id] || null;
        const adminJobs = jobsList.filter(j =>
          (j.admin_id === admin.id) ||
          (ownedShop && j.shop_id === ownedShop.id)
        );
        const completedJobs = adminJobs.filter(j => j.status === 'COMPLETED');
        const totalVolume = completedJobs.reduce((acc, j) => acc + Number(j.final_amount || 0), 0);
        // 1% Commission to Super Admin from this Admin's repair income
        const superAdminCommission = Math.round(totalVolume * 0.01);
        const sellerCommission = completedJobs.reduce((acc, j) => acc + Number(j.seller_commission_amount || 0), 0);
        const adminNetIncome = totalVolume - superAdminCommission - sellerCommission;

        return {
          id: admin.id,
          name: admin.name || 'Repair Admin',
          email: admin.email,
          phone: admin.phone || '',
          role: 'ADMIN',
          status: admin.status || 'PENDING',
          shopId: ownedShop?.id || admin.shop_id || null,
          shopName: ownedShop?.name || admin.shop_name || `${admin.name}'s Repair Center`,
          shopAddress: ownedShop?.address || 'Local Hub',
          totalJobs: adminJobs.length,
          completedJobs: completedJobs.length,
          totalVolume,
          superAdminCommission,
          sellerCommission,
          adminNetIncome,
          created_at: admin.created_at || new Date().toISOString(),
        };
      });
    } catch (e) {
      console.warn('getAllAdmins notice:', e.message);
      return [];
    }
  },

  // 12.75 Helper: Get live profile status for session refresh
  async getProfileStatus(idOrEmail) {
    if (!idOrEmail) return null;
    try {
      const isUUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(idOrEmail);
      const query = isUUID ? `id=eq.${idOrEmail}` : `email=eq.${encodeURIComponent(String(idOrEmail).toLowerCase().trim())}`;
      const data = await supabaseRest(`profiles?${query}&select=status`);
      if (Array.isArray(data) && data[0]?.status) {
        return data[0].status;
      }
    } catch (e) {
      console.warn('getProfileStatus notice:', e.message);
    }
    return null;
  },

  // 12.8 Super Admin: Update Admin Approval Status (Accept / Reject) - 100% Database-Driven
  async updateAdminStatus(adminId, newStatus) {
    if (!adminId) throw new Error('Admin ID is required.');
    const validStatuses = ['ACTIVE', 'REJECTED', 'PENDING', 'SUSPENDED'];
    if (!validStatuses.includes(newStatus)) {
      throw new Error(`Invalid status: ${newStatus}. Must be ACTIVE, REJECTED, or PENDING.`);
    }

    const actualStatus = newStatus;
    await supabaseRest(`profiles?id=eq.${adminId}`, {
      method: 'PATCH',
      body: {
        status: actualStatus,
        updated_at: new Date().toISOString(),
      },
    });

    // Also update associated shop verification status
    try {
      await supabaseRest(`shops?owner_id=eq.${adminId}`, {
        method: 'PATCH',
        body: {
          is_verified: actualStatus === 'ACTIVE',
          updated_at: new Date().toISOString(),
        },
      });
    } catch (shopErr) {
      console.warn('Shop status update note:', shopErr.message);
    }

    // If current session is this admin, update session
    if (typeof window !== 'undefined') {
      try {
        const sessionUser = JSON.parse(localStorage.getItem('smartfix_session_user') || 'null');
        if (sessionUser && (sessionUser.id === adminId || sessionUser.email === adminId)) {
          sessionUser.status = actualStatus;
          localStorage.setItem('smartfix_session_user', JSON.stringify(sessionUser));
          document.cookie = `smartfix_session_user=${encodeURIComponent(JSON.stringify(sessionUser))}; path=/; max-age=604800`;
        }
      } catch (e) { }
    }

    // Post audit notification alert
    try {
      await notificationService.addNotificationAlert({
        type: actualStatus === 'ACTIVE' ? 'ADMIN_ACCEPTED' : 'ADMIN_REJECTED',
        title: actualStatus === 'ACTIVE' ? 'Admin Application Approved' : 'Admin Application Rejected',
        message: `Super Admin ${actualStatus === 'ACTIVE' ? 'accepted and activated' : 'rejected'} Repair Shop Admin account (${adminId}).`,
        recipientRole: 'SUPER_ADMIN',
      });
    } catch (e) {
      console.warn('Audit notification notice:', e.message);
    }

    return { success: true, status: actualStatus };
  },

  // 12.9 Admin Profile, Promotional Bio, Social Media Links & Contact Management
  async getAdminProfile(adminId) {
    if (!adminId) return null;
    const [profiles, shops] = await Promise.all([
      supabaseRest(`profiles?id=eq.${adminId}&select=id,name,email,phone,role,status,shop_id`),
      supabaseRest(`shops?owner_id=eq.${adminId}&select=*`),
    ]);

    const profile = Array.isArray(profiles) && profiles[0] ? profiles[0] : null;
    let shop = Array.isArray(shops) && shops[0] ? shops[0] : null;

    if (!shop && profile?.shop_id) {
      const byId = await supabaseRest(`shops?id=eq.${profile.shop_id}&select=*`);
      shop = Array.isArray(byId) && byId[0] ? byId[0] : null;
    }

    const rawSocial =
      shop?.social_links && typeof shop.social_links === 'object' ? shop.social_links : {};

    return {
      id: profile?.id || adminId,
      name: profile?.name || '',
      email: profile?.email || '',
      phone: profile?.phone || shop?.phone || '',
      status: profile?.status || 'ACTIVE',
      shopId: shop?.id || profile?.shop_id || null,
      shopName: shop?.name || '',
      shopAddress: shop?.address || '',
      promoTitle: shop?.promo_title || '',
      promoDescription: shop?.promo_description || '',
      isPromoted: shop?.is_promoted ?? true,
      socialLinks: {
        instagram: rawSocial.instagram || '',
        facebook: rawSocial.facebook || '',
        youtube: rawSocial.youtube || '',
        website: rawSocial.website || '',
      },
    };
  },

  async updateAdminProfile(adminId, profileData) {
    if (!adminId) {
      throw new Error('Admin ID is required to update profile.');
    }

    const cleanName = String(profileData.name || '').trim();
    const cleanEmail = String(profileData.email || '').trim().toLowerCase();
    const cleanPhone = String(profileData.phone || '').trim();
    const cleanShopName = String(profileData.shopName || '').trim();
    const cleanShopAddress = String(profileData.shopAddress || '').trim();
    const cleanPromoTitle = String(profileData.promoTitle || '').trim();
    const cleanPromoDesc = String(profileData.promoDescription || '').trim();
    const isPromoted = profileData.isPromoted !== false;

    if (!cleanName || !cleanShopName || !cleanPhone || !cleanEmail) {
      throw new Error('Owner name, workshop name, contact phone, and email are required.');
    }

    const socialLinks = {
      instagram: String(profileData.socialLinks?.instagram || '').trim(),
      facebook: String(profileData.socialLinks?.facebook || '').trim(),
      youtube: String(profileData.socialLinks?.youtube || '').trim(),
      website: String(profileData.socialLinks?.website || '').trim(),
    };

    const now = new Date().toISOString();

    // 1. Update Admin profile contact info
    await supabaseRest(`profiles?id=eq.${adminId}`, {
      method: 'PATCH',
      body: {
        name: cleanName,
        email: cleanEmail,
        phone: cleanPhone,
        updated_at: now,
      },
    });

    // 2. Update or create linked workshop record
    const existingShops = await supabaseRest(`shops?owner_id=eq.${adminId}&select=id`);
    const existingShop = Array.isArray(existingShops) && existingShops[0] ? existingShops[0] : null;
    const shopPayload = {
      name: cleanShopName,
      address: cleanShopAddress || 'Local Repair Hub',
      phone: cleanPhone,
      promo_title: cleanPromoTitle || null,
      promo_description: cleanPromoDesc || null,
      social_links: socialLinks,
      is_promoted: isPromoted,
      updated_at: now,
    };

    let savedShop = null;
    if (existingShop?.id || profileData.shopId) {
      const targetShopId = existingShop?.id || profileData.shopId;
      const res = await supabaseRest(`shops?id=eq.${targetShopId}`, {
        method: 'PATCH',
        body: shopPayload,
      });
      savedShop = Array.isArray(res) && res[0] ? res[0] : { id: targetShopId, ...shopPayload };
    } else {
      const res = await supabaseRest('shops', {
        method: 'POST',
        body: {
          owner_id: adminId,
          is_verified: true,
          ...shopPayload,
        },
      });
      savedShop = Array.isArray(res) && res[0] ? res[0] : shopPayload;
      if (savedShop?.id) {
        await supabaseRest(`profiles?id=eq.${adminId}`, {
          method: 'PATCH',
          body: { shop_id: savedShop.id },
        });
      }
    }

    // 3. Sync browser session if currently logged in as this Admin
    if (typeof window !== 'undefined') {
      try {
        const sessionUser = JSON.parse(localStorage.getItem('smartfix_session_user') || 'null');
        if (sessionUser && sessionUser.id === adminId) {
          const updatedSession = {
            ...sessionUser,
            name: cleanName,
            email: cleanEmail,
            phone: cleanPhone,
            shopName: cleanShopName,
            shopId: savedShop?.id || sessionUser.shopId || null,
          };
          localStorage.setItem('smartfix_session_user', JSON.stringify(updatedSession));
          document.cookie = `smartfix_session_user=${encodeURIComponent(JSON.stringify(updatedSession))}; path=/; max-age=604800`;
        }
      } catch (e) { }
    }

    return {
      id: adminId,
      name: cleanName,
      email: cleanEmail,
      phone: cleanPhone,
      shopId: savedShop?.id || profileData.shopId || null,
      shopName: cleanShopName,
      shopAddress: cleanShopAddress || 'Local Repair Hub',
      promoTitle: cleanPromoTitle,
      promoDescription: cleanPromoDesc,
      isPromoted,
      socialLinks,
    };
  },

  async getPromotedWorkshops() {
    const [shops, admins] = await Promise.all([
      supabaseRest('shops?select=*&order=updated_at.desc'),
      supabaseRest('profiles?role=eq.ADMIN&select=id,name,email,phone,status'),
    ]);

    const adminMap = {};
    (Array.isArray(admins) ? admins : []).forEach((a) => {
      if (a.id) adminMap[a.id] = a;
    });

    return (Array.isArray(shops) ? shops : [])
      .filter((s) => {
        const owner = s.owner_id ? adminMap[s.owner_id] : null;
        const activeOwner = !owner || owner.status === 'ACTIVE';
        return s.is_verified !== false && s.is_promoted !== false && activeOwner;
      })
      .map((s) => {
        const owner = s.owner_id ? adminMap[s.owner_id] : null;
        const rawSocial = s.social_links && typeof s.social_links === 'object' ? s.social_links : {};
        return {
          id: s.id,
          ownerId: s.owner_id,
          shopName: s.name,
          address: s.address,
          phone: s.phone || owner?.phone || '',
          ownerName: owner?.name || 'Workshop Lead',
          ownerEmail: owner?.email || '',
          promoTitle: s.promo_title || '',
          promoDescription: s.promo_description || '',
          isPromoted: s.is_promoted !== false,
          socialLinks: {
            instagram: rawSocial.instagram || '',
            facebook: rawSocial.facebook || '',
            youtube: rawSocial.youtube || '',
            website: rawSocial.website || '',
          },
        };
      });
  },

  // 11. Offers Management
  async getOffers() {
    try {
      const data = await supabaseRest('offers?select=*&order=created_at.desc');
      return Array.isArray(data) ? data : [];
    } catch (e) {
      console.error('Supabase getOffers error:', e.message);
      return [];
    }
  },

  async addOffer(offerData) {
    const newOffer = {
      title: offerData.title,
      description: offerData.description || '',
      discount_percent: Number(offerData.discountPercent || 10),
      shop_id: offerData.shopId || null,
      valid_until: offerData.validUntil || new Date(Date.now() + 30 * 86400000).toISOString(),
    };

    const res = await supabaseRest('offers', {
      method: 'POST',
      body: newOffer,
    });

    return Array.isArray(res) && res[0] ? res[0] : newOffer;
  },

  async deleteOffer(offerId) {
    await supabaseRest(`offers?id=eq.${offerId}`, { method: 'DELETE' });
    return true;
  },

  // 13. Customer Inquiries Management (Zero login required for customers)
  async submitCustomerInquiry(inquiryData) {
    const newInquiry = {
      item_type: inquiryData.itemType || 'PRODUCT',
      item_id: String(inquiryData.itemId || ''),
      item_title: inquiryData.itemTitle || 'Product',
      shop_id: inquiryData.shopId || null,
      shop_name: inquiryData.shopName || 'Shop Partner',
      owner_role: inquiryData.ownerRole || 'SELLER',
      customer_name: inquiryData.customerName?.trim() || 'Anonymous Customer',
      customer_phone: inquiryData.customerPhone?.trim() || '',
      message: inquiryData.message?.trim() || '',
      status: 'NEW',
    };

    const res = await supabaseRest('inquiries', {
      method: 'POST',
      body: newInquiry,
    });
    if (Array.isArray(res) && res[0]) {
      return res[0];
    }
    throw new Error('Failed to save inquiry to Supabase.');
  },

  async getInquiries(filter = {}) {
    // 100% Database-driven fetch
    try {
      let endpoint = 'inquiries?select=*&order=created_at.desc';
      if (filter.ownerRole) {
        endpoint += `&owner_role=eq.${filter.ownerRole}`;
      }
      if (filter.shopId) {
        endpoint += `&shop_id=eq.${filter.shopId}`;
      }
      const data = await supabaseRest(endpoint);
      return Array.isArray(data) ? data : [];
    } catch (err) {
      console.warn('Supabase getInquiries notice:', err.message);
      return [];
    }
  },

  async updateInquiryStatus(inquiryId, status) {
    await supabaseRest(`inquiries?id=eq.${inquiryId}`, {
      method: 'PATCH',
      body: { status },
    });

    return { id: inquiryId, status };
  },

  // 15. Seller Wallet Payout Requests (UPI / Bank Settlement)
  async requestPayout(payoutData) {
    const amount = Number(payoutData.amount);
    if (!amount || amount <= 0) {
      throw new Error('Please enter a valid payout amount.');
    }
    if (!payoutData.upiId && !payoutData.bankAccountNo) {
      throw new Error('Please provide either a UPI ID or Bank Account Details for the transfer.');
    }

    const newRequest = {
      seller_id: payoutData.sellerId,
      seller_name: payoutData.sellerName,
      shop_id: payoutData.shopId || null,
      admin_id: payoutData.adminId || null,
      amount,
      payment_method: payoutData.paymentMethod || 'UPI',
      upi_id: payoutData.upiId || null,
      bank_account_no: payoutData.bankAccountNo || null,
      bank_ifsc: payoutData.bankIfsc || null,
      status: 'PENDING',
    };

    const res = await supabaseRest('payout_requests', {
      method: 'POST',
      body: newRequest,
    });

    // Notify assigned admin & super admin
    try {
      await notificationService.addNotificationAlert({
        type: 'PAYOUT_REQUESTED',
        title: `₹${amount} Payout Requested by ${payoutData.sellerName}`,
        message: `${payoutData.sellerName} requested a payout of ₹${amount} via ${payoutData.paymentMethod || 'UPI'}.`,
        recipientRole: 'ADMIN',
      });
    } catch (e) { }

    return Array.isArray(res) && res[0] ? res[0] : newRequest;
  },

  async getPayoutRequests(filter = {}) {
    try {
      let endpoint = 'payout_requests?select=*&order=created_at.desc';
      if (filter.sellerId) endpoint += `&seller_id=eq.${filter.sellerId}`;
      if (filter.adminId) endpoint += `&admin_id=eq.${filter.adminId}`;
      if (filter.status) endpoint += `&status=eq.${filter.status}`;
      const data = await supabaseRest(endpoint);
      return Array.isArray(data) ? data : [];
    } catch (e) {
      console.warn('getPayoutRequests notice:', e.message);
      return [];
    }
  },

  async processPayoutRequest(payoutId, transactionRef, notes = '') {
    const updates = {
      status: 'PROCESSED',
      transaction_ref: transactionRef || `UTR-${Date.now()}`,
      processed_at: new Date().toISOString(),
      notes,
      updated_at: new Date().toISOString(),
    };

    const res = await supabaseRest(`payout_requests?id=eq.${payoutId}`, {
      method: 'PATCH',
      body: updates,
    });

    return Array.isArray(res) && res[0] ? res[0] : { id: payoutId, ...updates };
  },
};

export default supabaseService;

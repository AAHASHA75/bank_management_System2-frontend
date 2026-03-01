/**
 * Admin functionalities mapped to backend API
 * BASE URL is implicitly http://localhost:8080 from api.js
 */

const AdminAPI = {
    /**
     * Get All Customers
     * GET /admin/allcustomers
     */
    async getAllCustomers() {
        try {
            return await apiCall('/admin/allcustomers');
        } catch (error) {
            console.error("Error fetching all customers:", error);
            showToast("Failed to fetch customers lineup", "error");
            return [];
        }
    },

    /**
     * Get All Accounts
     * GET /admin/allaccount
     */
    async getAllAccounts() {
        try {
            return await apiCall('/admin/allaccount');
        } catch (error) {
            console.error("Error fetching all accounts:", error);
            showToast("Failed to fetch accounts", "error");
            return [];
        }
    },

    /**
     * Block Account
     * PUT /admin/{accountno}/block
     */
    async blockAccount(accountNo) {
        try {
            const response = await apiCall(`/admin/${accountNo}/block`, {
                method: 'PUT'
            });
            showToast(response || `Account ${accountNo} Blocked`, "success");
            return true;
        } catch (error) {
            showToast(error.message || `Failed to block account ${accountNo}`, "error");
            return false;
        }
    },

    /**
     * Unblock Account
     * PUT /admin/{accountno}/unblock
     */
    async unblockAccount(accountNo) {
        try {
            const response = await apiCall(`/admin/${accountNo}/unblock`, {
                method: 'PUT'
            });
            showToast(response || `Account ${accountNo} Unblocked`, "success");
            return true;
        } catch (error) {
            showToast(error.message || `Failed to unblock account ${accountNo}`, "error");
            return false;
        }
    },

    /**
     * Set Account Inactive
     * PUT /admin/{accountno}/inactive
     */
    async setAccountInactive(accountNo) {
        try {
            const response = await apiCall(`/admin/${accountNo}/inactive`, {
                method: 'PUT'
            });
            showToast(response || `Account ${accountNo} marked Inactive`, "success");
            return true;
        } catch (error) {
            showToast(error.message || `Failed to mark account ${accountNo} inactive`, "error");
            return false;
        }
    }
};

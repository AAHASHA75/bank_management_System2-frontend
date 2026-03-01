/**
 * Customer functionalities mapped to backend API
 * BASE URL is implicitly http://localhost:8080 from api.js
 */

const CustomerAPI = {
    /**
     * Get Customer Accounts
     * GET /accounts/{customerId}
     * Returns: List of Account objects
     */
    async getAccounts() {
        const customerId = localStorage.getItem('customerId');
        if (!customerId) return [];
        try {
            return await apiCall(`/accounts/${customerId}`);
        } catch (error) {
            console.error("Error fetching accounts:", error);
            showToast("Failed to fetch accounts", "error");
            return [];
        }
    },

    /**
     * Create Account
     * POST /accounts/create/{customerId}
     */
    async createAccount() {
        const customerId = localStorage.getItem('customerId');
        try {
            const response = await apiCall(`/accounts/create/${customerId}`, {
                method: 'POST'
            });
            showToast(response || "Account Created Successfully", "success");
            return true;
        } catch (error) {
            showToast(error.message || "Failed to create account", "error");
            return false;
        }
    },

    /**
     * Get single account balance
     * GET /accounts/balance/{accountno}
     */
    async checkBalance(accountNo) {
        try {
            const balance = await apiCall(`/accounts/balance/${accountNo}`);
            return balance;
        } catch (error) {
            showToast(error.message || `Failed to check balance for ${accountNo}`, "error");
            return null;
        }
    },

    /**
     * Deposit Amount
     * PUT /accounts/deposit/{accountno}/{amount}
     */
    async deposit(accountNo, amount) {
        if (!amount || amount <= 0) {
            showToast("Please enter a valid amount", "warning");
            return false;
        }
        try {
            const response = await apiCall(`/accounts/deposit/${accountNo}/${amount}`, {
                method: 'PUT'
            });
            showToast(response || "Deposit Successful", "success");
            return true;
        } catch (error) {
            showToast(error.message || "Failed to deposit", "error");
            return false;
        }
    },

    /**
     * Withdraw Amount
     * PUT /accounts/withdraw/{accountno}/{amount}
     */
    async withdraw(accountNo, amount) {
        if (!amount || amount <= 0) {
            showToast("Please enter a valid amount", "warning");
            return false;
        }
        try {
            const response = await apiCall(`/accounts/withdraw/${accountNo}/${amount}`, {
                method: 'PUT'
            });
            showToast(response || "Withdrawal Successful", "success");
            return true;
        } catch (error) {
            showToast(error.message || "Failed to withdraw", "error");
            return false;
        }
    },

    /**
     * Get Transactions for an account
     * GET /accounts/transactions/{accountno}
     */
    async getTransactions(accountNo) {
        try {
            const transactions = await apiCall(`/accounts/transactions/${accountNo}`);
            return transactions;
        } catch (error) {
            showToast("No transactions found or failed to fetch", "warning");
            return [];
        }
    }
};

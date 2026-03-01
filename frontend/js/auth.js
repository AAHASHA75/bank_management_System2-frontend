/**
 * Authentication operations mapped to backend API
 */

const Auth = {
    /**
     * Customer Login
     * POST /customer/login
     * Requires: { email, password }
     */
    async customerLogin(email, password) {
        try {
            const body = JSON.stringify({ email, password });
            const response = await apiCall('/customer/login', {
                method: 'POST',
                body: body
            });

            // The backend return string like "Login Successfull! Customer ID: 1" 
            // OR error string like "Customer not found." etc.
            if (response.toLowerCase().includes("successful") || response.toLowerCase().includes("success")) {
                showToast("Login Successful", "success");

                try {
                    // Fetch all customers to find our ID by email since backend doesn't explicitly return it
                    const customersReq = await fetch(`${BASE_URL}/admin/allcustomers`);
                    const customers = await customersReq.json();
                    const me = customers.find(c => c.email === email);

                    if (me && me.id) {
                        localStorage.setItem('customerId', me.id);
                    }
                } catch (e) {
                    console.error("Could not fetch customer ID", e);
                }

                setTimeout(() => {
                    window.location.href = 'customer-dashboard.html';
                }, 1000);
            } else {
                showToast(response || "Login Failed", "error");
            }
        } catch (error) {
            showToast(error.message || "An error occurred during login", "error");
        }
    },

    /**
     * Customer Register
     * POST /customer/register
     * Requires: Customer JSON body
     */
    async customerRegister(name, email, password) {
        try {
            const body = JSON.stringify({ name, email, password });
            const response = await apiCall('/customer/register', {
                method: 'POST',
                body: body
            });

            // Expected response: "Registration successfull. Your Customer ID is: X"
            if (response.toLowerCase().includes("successful") || response.toLowerCase().includes("success")) {
                showToast("Registration Successful!", "success");

                try {
                    // Fetch all customers to find our ID by email since backend doesn't explicitly return it
                    const customersReq = await fetch(`${BASE_URL}/admin/allcustomers`);
                    const customers = await customersReq.json();
                    const me = customers.find(c => c.email === email);

                    if (me && me.id) {
                        localStorage.setItem('customerId', me.id);
                        setTimeout(() => {
                            window.location.href = 'customer-dashboard.html';
                        }, 1500);
                        return;
                    }
                } catch (e) {
                    console.error("Could not fetch customer ID", e);
                }

                // Fallback redirect to login
                setTimeout(() => {
                    window.location.href = 'customer-login.html';
                }, 1500);
            } else {
                showToast(response, "error");
            }
        } catch (error) {
            showToast(error.message || "An error occurred during registration", "error");
        }
    },

    /**
     * Admin Login
     * POST /admin/login
     * Requires: { email, password }
     */
    async adminLogin(email, password) {
        try {
            const body = JSON.stringify({ email, password });
            const response = await apiCall('/admin/login', {
                method: 'POST',
                body: body
            });

            if (response.includes("Successful")) {
                showToast("Admin Login Successful", "success");
                localStorage.setItem('adminRole', 'true');
                setTimeout(() => {
                    window.location.href = 'admin-dashboard.html';
                }, 1000);
            } else {
                showToast(response || "Login Failed", "error");
            }
        } catch (error) {
            showToast(error.message || "An error occurred during admin login", "error");
        }
    },

    /**
     * Helper to verify if customer is logged in
     */
    requireCustomer() {
        if (!localStorage.getItem('customerId')) {
            window.location.href = 'customer-login.html';
        }
    },

    /**
     * Helper to verify if admin is logged in
     */
    requireAdmin() {
        if (!localStorage.getItem('adminRole')) {
            window.location.href = 'admin-login.html';
        }
    }
};

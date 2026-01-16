const STORAGE_KEY = 'jarurat_care_requests';

// Initial dummy data to populate if empty
const INITIAL_DATA = [
    {
        id: 'req_1',
        fullName: 'Ramesh Gupta',
        email: 'ramesh.g@example.com',
        phone: '9876543210',
        userType: 'Patient',
        supportType: 'Medical Assistance',
        description: 'Requires dialysis support twice a week. Unable to afford private care.',
        status: 'New',
        date: new Date(Date.now() - 86400000 * 2).toISOString(), // 2 days ago
    },
    {
        id: 'req_2',
        fullName: 'Priya Singh',
        email: 'priya.s@example.com',
        phone: '8765432109',
        userType: 'Volunteer',
        supportType: 'General',
        description: 'I am a retired nurse looking to volunteer on weekends.',
        status: 'In Progress',
        date: new Date(Date.now() - 86400000 * 5).toISOString(), // 5 days ago
    }
];

export const MockApi = {
    // Get all requests
    getRequests: () => {
        const data = localStorage.getItem(STORAGE_KEY);
        if (!data) {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_DATA));
            return INITIAL_DATA;
        }
        return JSON.parse(data);
    },

    // Submit a new request
    submitRequest: (formData) => {
        const requests = MockApi.getRequests();
        const newRequest = {
            id: `req_${Date.now()}`,
            ...formData,
            status: 'New',
            date: new Date().toISOString()
        };
        requests.unshift(newRequest); // Add to top
        localStorage.setItem(STORAGE_KEY, JSON.stringify(requests));
        return new Promise((resolve) => {
            setTimeout(() => resolve(newRequest), 800); // Simulate network delay
        });
    },

    // Update request status (for Admin)
    updateStatus: (id, newStatus) => {
        const requests = MockApi.getRequests();
        const updatedRequests = requests.map(req =>
            req.id === id ? { ...req, status: newStatus } : req
        );
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedRequests));
        return updatedRequests;
    }
};

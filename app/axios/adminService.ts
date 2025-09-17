import axios from 'axios';

async function registerAdmin(adminData: any) {
    try {
        // Create the data object to send
        const dataToSend = {
            name: adminData.name,
            phone: adminData.phone,
            email: adminData.email,
            password: adminData.password,
            gender: adminData.gender
        };

        // API call to admin registration endpoint
        const response = await axios.post('http://localhost:3000/admin', 
            dataToSend, 
            {
                headers: {
                    'Content-Type': 'application/json'
                }
            }
        );
        
        const data = response.data;
        console.log(data);
        return data;
        
    } catch (error) {
        console.error(error);
        throw error;
    }
}

export default registerAdmin;
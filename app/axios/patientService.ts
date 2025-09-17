import axios from 'axios';

async function registerPatient(patientData: any) {
    try {
        const formData = new FormData();
        
        
        formData.append('fullName', patientData.fullName);
        formData.append('email', patientData.email);
        formData.append('password', patientData.password);
        formData.append('gender', patientData.gender);
        formData.append('status', patientData.status);
        
        
        if (patientData.address) {
            formData.append('address', patientData.address);
        }
        if (patientData.age) {
            formData.append('age', patientData.age);
        }
        
        
        if (patientData.photo) {
            formData.append('photo', patientData.photo);
        }

        
        const response = await axios.post('http://localhost:3000/patients/register', 
            formData, 
            {
                headers: {
                    'Content-Type': 'multipart/form-data'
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

export default registerPatient;
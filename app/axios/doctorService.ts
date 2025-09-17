import axios from 'axios';

async function registerDoctor(doctorData: any) {
    try {
        // Create a plain object instead of FormData since we're not uploading files
       console.log(doctorData)
        // API call to doctor registration endpoint
        const response = await axios.post('http://localhost:3000/doctors/register', 
            doctorData, 
           
        );
        
        const data = response.data;
        console.log(data);
        return data;
        
    } catch (error) {
        console.error(error);
        throw error;
    }
}

export default registerDoctor;
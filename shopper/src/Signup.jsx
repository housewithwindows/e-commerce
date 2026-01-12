import { useAuth } from "./authcontext.jsx";
import { useForm } from "./hooks/useForm"

const Signup = () => {
    const {signup} = useAuth();
    const [formData, handleChange] = useForm({
        fullname: '',
        email: '',
        password: ''
    });

    const handleSubmit = (e) => {
        e.preventDefault();

        signup(formData);
    }
    
    return (
        <main>
            <h1>Signup</h1>

            <form onSubmit={handleSubmit}>
                <input type="text" value={formData.fullname} onChange={handleChange} name="fullname" placeholder="Fullname" required />
                <input type="email" value={formData.email} onChange={handleChange} name="email" placeholder="Email" required />
                <input type="password" value={formData.password} onChange={handleChange} name="password" placeholder="Password" required />
                <button>Submit</button>
            </form>
        
        </main>
    )
}

export default Signup;
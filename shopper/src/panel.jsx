import { useAuth } from "./authcontext"
import { useLaptop } from "./laptopcontext";
import Catalog from "./Catalog";

const AddLaptop = () => {
    const { addLaptop } = useLaptop();

    const handleSubmit = (e) => {
        e.preventDefault();

        const formData = new FormData(e.target);

        addLaptop(formData);
    };

    return (
        <div className="max-w-lg mx-auto bg-white p-6 rounded-lg shadow" >
            <h2 className="text-2xl font-semibold mb-4 text-gray-800">Add Laptop</h2>

            <form onSubmit={handleSubmit} encType="multipart/form-data" className="flex flex-col gap-3">
                <input name="brand" placeholder="Brand" className="border rounded px-2 py-1" required />
                <input name="model" placeholder="Model" className="border rounded px-2 py-1" required />
                <input name="processor" placeholder="Processor" className="border rounded px-2 py-1" required />
                <input name="ram" placeholder="RAM" className="border rounded px-2 py-1" required />
                <input name="storage" placeholder="Storage" className="border rounded px-2 py-1" required />
                <input name="graphics" placeholder="Graphics" className="border rounded px-2 py-1" required />
                <input name="display" placeholder="Display" className="border rounded px-2 py-1" required />
                <input name="os" placeholder="Operating System" className="border rounded px-2 py-1" required />
                <input name="price" type="number" placeholder="Price" className="border rounded px-2 py-1" required />
                <input name="stock" type="number" placeholder="Stock" className="border rounded px-2 py-1" required />
                <textarea
                    name="description"
                    placeholder="Description"
                    className="border rounded px-2 py-1"
                    rows="3"
                    required
                />
                    <input
                    type="file"
                    name="images"
                    multiple
                    className="border rounded px-2 py-1"
                    required
                />

                <button
                    type="submit"
                    className="mt-3 bg-blue-600 text-white rounded px-4 py-2 hover:bg-blue-700"
                    >
                    Submit
                </button>
            </form>
        </div>
    );
};


const Panel = () => {
    const { user } = useAuth();

    return (
        <main className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
            <div className="bg-white shadow-lg rounded-lg p-8 w-full max-w-md">
                <h1 className="text-3xl font-bold mb-6 text-center text-blue-600">Panel</h1>
                <div className="space-y-4">
                    <div>
                        <span className="block text-gray-500 text-sm">Full Name</span>
                        <p className="text-lg font-medium">{user.fullname}</p>
                    </div>
                    <div>
                        <span className="block text-gray-500 text-sm">Email</span>
                        <p className="text-lg font-medium">{user.email}</p>
                    </div>
                    <div>
                        <span className="block text-gray-500 text-sm">Role</span>
                        <p className="text-lg font-medium">{user.role}</p>
                    </div>
                </div>
            </div>

            {
                (user.role === "admin" || user.role === "moderator") && (
                    <>
                        <Catalog />
                        <AddLaptop />
                    </>
                )
            }
            
        </main>
    )
}

export default Panel;
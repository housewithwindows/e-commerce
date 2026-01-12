/* eslint-disable react/prop-types */
import { useContext,useState, createContext } from "react";

const LaptopContext = createContext();

export const useLaptop = () => useContext(LaptopContext);

const API_URL = import.meta.env.VITE_API_URL + '/api';

export const LaptopProvider = ({ children }) => {
    const [laptops, setLaptops] = useState([]);
    const [cart,setCart] = useState([])
    const getLaptops = async () => {
        try {
            const res = await fetch(`${API_URL}/laptops`);
            if (!res.ok) {
                throw new Error("Something went wrong!");
            }
            const result = await res.json();
            setLaptops(result);
        } catch (err) {
            alert(err.message);
        }
    };

    const deleteLaptop = async (id) => {
        try {
            const res = await fetch(`${API_URL}/laptops/${id}`, {
                method: "DELETE",
                credentials: "include"
            });

            if (!res.ok) {
                const result = await res.json();
                throw new Error(result.message);
            }

            setLaptops(prev => prev.filter(laptop => laptop._id !== id));
        } catch (err) {
            alert(err.message);
        }
    };
const updateLaptop = async (data,laptopId) => {
    try {
    const res = await fetch(`${API_URL}/laptops/${laptopId}`, {
        method: 'PATCH',
        headers:{
                "Content-Type": "application/json"
        },
        body: JSON.stringify(data),
        credentials: 'include',
    });

    const result = await res.json();

        if(!res.ok) {
                throw new Error(result.message);
        }
        
    const index = laptops.findIndex(laptop => laptop._id === laptopId)
    const copyArr = [...laptops]
    copyArr.splice(1,index,result)
    
  } catch (err) {
    console.error(err);
  }
}

const addLaptop = async (id, formData) => {
        try {
            const res = await fetch(`${API_URL}/laptops/${id}`, {
                method: "PATCH",
                credentials: 'include',
                body: formData
            });

            const result = await res.json();

            if(!res.ok) {
                throw new Error(result.message);
            }

            console.log(result);
        }catch(err) {
            alert(err.message);
        }
    }
    const addToCart = (product) => {
        const laptop = cart.find(obj => obj._id === product._id);

        if(laptop) {
            setCart(prev => prev.map(obj => obj._id === product._id ? {...obj, quantity: obj.quantity + 1} : obj));
            return;
        }

        setCart(prev => [...prev, {...product, quantity: 1}])
    };
    return (
        <LaptopContext.Provider value={{ laptops, getLaptops, deleteLaptop, updateLaptop,addLaptop }}>
            {children}
        </LaptopContext.Provider>
    );
};

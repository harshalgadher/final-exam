import { useState } from 'react'
import Navbar from '../components/Navbar'
import { toast } from 'react-toastify'
import { useNavigate } from 'react-router-dom'
import { db } from '../config/firebase'
import { addDoc, collection } from 'firebase/firestore'

const AddStudent = () => {
    const [input, setInput] = useState({
        fname: '',
        lname: '',
        email: '',
        phone: '',
        location: '',
    })

    const navigate = useNavigate();


    const handleChange = (e) => {
        setInput({ ...input, [e.target.id]: e.target.value });
    }


    const handleSubmit = async (e) => {
        e.preventDefault();

        try {

            const docRef = await addDoc(collection(db, "students"), input);
            console.log("Document written with ID: ", docRef.id);

            toast.success('Student added successfully..✅');

            setInput({
                fname: '',
                lname: '',
                email: '',
                phone: '',
                location: '',
            });
            navigate('/students');
        } catch (error) {
            console.error("Error adding student: ", error);
            toast.error("Failed to add student..❌");
        }
    }

    return (
        <>
            <Navbar />
            <div>
                <form className="max-w-md mx-auto mt-10" onSubmit={handleSubmit}>
                    <h3 className='text-2xl font-bold mb-8 underline'>Add Student Form</h3>

                    <div className="grid md:grid-cols-2 md:gap-6">
                        <div className="relative z-0 w-full mb-5 group">
                            <input
                                onChange={handleChange}
                                type="text"
                                value={input.fname}
                                id="fname"
                                className="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 focus:outline-none focus:ring-0 focus:border-blue-600 peer"
                                placeholder=" " required
                            />
                            <label htmlFor="fname" className="peer-focus:font-medium absolute text-sm text-gray-500 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">First name</label>
                        </div>

                        <div className="relative z-0 w-full mb-5 group">
                            <input
                                onChange={handleChange}
                                type="text"
                                value={input.lname}
                                id="lname"
                                className="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 focus:outline-none focus:ring-0 focus:border-blue-600 peer"
                                placeholder=" " required
                            />
                            <label htmlFor="lname" className="peer-focus:font-medium absolute text-sm text-gray-500 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">Last name</label>
                        </div>
                    </div>

                    <div className="relative z-0 w-full mb-5 group">
                        <input
                            onChange={handleChange}
                            type="email"
                            value={input.email}
                            id="email"
                            className="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 focus:outline-none focus:ring-0 focus:border-blue-600 peer"
                            placeholder=" " required
                        />
                        <label htmlFor="email" className="peer-focus:font-medium absolute text-sm text-gray-500 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">Email address</label>
                    </div>

                    <div className="grid md:grid-cols-2 md:gap-6">
                        <div className="relative z-0 w-full mb-5 group">
                            <input
                                onChange={handleChange}
                                type="tel"
                                value={input.phone}
                                pattern="[0-9]{10}"
                                id="phone"
                                className="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 focus:outline-none focus:ring-0 focus:border-blue-600 peer"
                                placeholder=" " required
                            />
                            <label htmlFor="phone" className="peer-focus:font-medium absolute text-sm text-gray-500 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">Phone number</label>
                        </div>

                        <div className="relative z-0 w-full mb-5 group">
                            <input
                                onChange={handleChange}
                                type="text"
                                value={input.location}
                                id="location"
                                className="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 focus:outline-none focus:ring-0 focus:border-blue-600 peer"
                                placeholder=" " required
                            />
                            <label htmlFor="location" className="peer-focus:font-medium absolute text-sm text-gray-500 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">Location</label>
                        </div>
                    </div>

                    <button
                        type="submit"
                        className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm w-full sm:w-auto px-5 py-2.5 text-center"
                    >
                        Submit
                    </button>
                </form>
            </div>
        </>
    )
}

export default AddStudent

import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar"
import { collection, getDocs } from "firebase/firestore";
import { db } from "../config/firebase";
import { useState } from "react";

const Students = () => {
    const navigate = useNavigate();
    const [data, setData] = useState([]);

    const display = async () => {
        const querySnapshot = await getDocs(collection(db, "users"));
        querySnapshot.forEach((doc) => {
            let itemArr = [];
            querySnapshot.forEach((doc) => {
                itemArr.push({ id: doc.id, ...doc.data() });
            });
            setData(itemArr);
        });
    }

    return (
        <>
            <Navbar />
            <div>
                <h1 className="text-3xl font-bold text-center mt-10">Students Page</h1>
                <p className="text-center mt-4">Here you can manage your students.</p>
                <div className="flex justify-center mt-8">
                    <button className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600" onClick={() => { navigate('/add-student') }}>
                        Add Student
                    </button>
                </div>
                <div className="mt-8">
                    <table className="min-w-full bg-white border border-gray-200">
                        <thead>
                            <tr>
                                <th className="py-2 px-4 border-b border-gray-200">First Name</th>
                                <th className="py-2 px-4 border-b border-gray-200">Last Name</th>
                                <th className="py-2 px-4 border-b border-gray-200">Email</th>
                                <th className="py-2 px-4 border-b border-gray-200">Phone</th>
                                <th className="py-2 px-4 border-b border-gray-200">Location</th>
                                <th className="py-2 px-4 border-b border-gray-200">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {
                                data.map((std) => {
                                    <tr>
                                        <td className="py-2 px-4 border-b border-gray-200 text-center">
                                            {std.fname}
                                        </td>
                                        <td className="py-2 px-4 border-b border-gray-200 text-center">
                                            {std.lname}
                                        </td>
                                        <td className="py-2 px-4 border-b border-gray-200 text-center">
                                             {std.email}
                                        </td>
                                        <td className="py-2 px-4 border-b border-gray-200 text-center">
                                            {std.phone}
                                        </td>
                                        <td className="py-2 px-4 border-b border-gray-200 text-center">
                                             {std.location}
                                        </td>
                                        <td className="py-2 px-4 border-b border-gray-200 text-center">
                                            <button className="bg-green-500 text-white px-2 py-1 rounded-lg hover:bg-green-600 mr-2">edit</button>
                                            <button className="bg-red-500 text-white px-2 py-1 rounded-lg hover:bg-red-600">Delete</button>
                                        </td>
                                    </tr>
                                })
                            }

                        </tbody>
                    </table>
                </div>
            </div>
        </>
    )
}

export default Students
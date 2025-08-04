import React, { useState } from 'react';
import { FaLongArrowAltLeft } from "react-icons/fa";

function VolunteerForm() {
    const [firstname, setfirstname] = useState('');
    const [lastName, setLastName] = useState('');
    const [email, setEmail] = useState('');
    const [contactNo, setContactNo] = useState('');
    const [comments, setComment] = useState('');


    function Updatefirstname(e) {
        let value = e.target.value;
        setfirstname(value);
    }
    function Updatelastname(e) {
        let value = e.target.value;
        setLastName(value);
    }

    function Updatemail(e) {
        let value = e.target.value;
        setEmail(value);
    }

    function Updatecontactno(e) {
        let value = e.target.value;
        setContactNo(value);
    }

    function Updateinfo(e) {
        let value = e.target.value;
        setComment(value);
    }
    return (
        <div>
            <form className="row g-3 mx-3 my-4">
                <div className="col-md-4">
                    <label htmlFor="validationDefault01" className="form-label">First name</label>
                    <input type="text" className="form-control" id="validationDefault01" value={firstname} onChange={Updatefirstname} required />
                </div>
                <div className="col-md-4">
                    <label htmlFor="validationDefault02" className="form-label">Last name</label>
                    <input type="text" className="form-control" id="validationDefault02" value={lastName} onChange={Updatelastname} required />
                </div>
                <div className="col-md-6">
                    <label htmlFor="validationDefault03" className="form-label">E-mail</label>
                    <input type="email" className="form-control" id="validationDefault03" value={email} onChange={Updatemail} required />
                </div>
                <div className="col-md-6">
                    <label htmlFor="validationDefault04" className="form-label">Contact No</label>
                    <input type="number" className="form-control" id="validationDefault04" value={contactNo} onChange={Updatecontactno} required />
                </div>
                <div className="col-md-6">
                    <label htmlFor="validationDefault05" className="form-label">Comments</label>
                    <textarea style={{ height: '200px' }} type="text" className="form-control" id="validationDefault05" value={comments} onChange={Updateinfo} required />
                </div>
                <div className="col-12">
                    <button className="btn btn-primary" type="submit">Submit form</button>
                </div>
                <div>
                    <a href="/"><h1 className="float-end text-danger my-3"><FaLongArrowAltLeft />BackToHome</h1></a>
                </div>
            </form>
        </div>
    )
}

export default VolunteerForm

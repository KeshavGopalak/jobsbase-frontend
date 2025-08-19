import { NavLink } from "react-router-dom";
import React from "react";
import BusinessNavbar from "./BusinessNavbar";
import { useEffect } from "react";
function ManageApplicants() {

    const getJobDetails = async (jobId) => {
        try {
            const response = await fetch(`https://7z5574jm-9000.use.devtunnels.ms/jobs_business/${jobId}`);
            if (!response.ok) throw new Error("Failed to fetch job details");
            const data = await response.json();
            getJobDetails(data);
        } catch (error) {
            console.error(error);
        }
    };
    useEffect(() => {
        const jobId = getparams.id; // Replace with actual job ID
        getJobDetails(jobId);
    }, []);

    return (
        <>
            <BusinessNavbar />
            <h1>Manage Applicants</h1>
            <NavLink to="/business/manage-jobs">Back to Manage Jobs</NavLink>
        </>
    );
}

export default ManageApplicants;

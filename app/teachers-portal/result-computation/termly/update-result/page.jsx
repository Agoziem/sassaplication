"use client";
import React, { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import PageTitle from "@/components/PageTitle/PageTitle";
import ResultForm from "@/components/form/resultform";

const UpdateStudent = () => {
  const [studentresult, setStudentResult] = useState({
    student: "",
    CA: "",
    Exam: "",
    is_exam_only: false,
  });
  const [submitting, setSubmitting] = useState(false);
  const router = useRouter();
  const searchParams = useSearchParams();
  const resultID = searchParams.get("id");
  const [showAlert, setShowAlert] = useState({
    show: false,
    message: "",
    type: "",
  });
  const DJANGO_URL = process.env.NEXT_PUBLIC_DJANGO_API_BASE_URL;

  useEffect(() => {
    const getStudentDetails = async () => {
      const response = await fetch(
        `${DJANGO_URL}/resultapi/getResult/${resultID}/`
      );
      const data = await response.json();
      console.log(data);
      setStudentResult({
        student: data.student,
        CA: data.CA,
        Exam: data.Exam,
        is_exam_only: data.is_exam_only || false,
      });
    };

    if (resultID) getStudentDetails();
  }, [resultID]);

  const updateStudent = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    if (!resultID) return alert("Missing resultID!");

    try {
      const response = await fetch(
        `${DJANGO_URL}/resultapi/updateResult/${resultID}/`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            student: studentresult.student,
            CA: studentresult.CA,
            Exam: studentresult.Exam,
          }),
        }
      );

      if (response.ok) {
        setShowAlert(
          {
            show: true,
            message: "Student result updated successfully",
            type: "success",
          },
          setTimeout(() => {
            setShowAlert({
              show: false,
              message: "",
              type: "",
            });
          }, 3000)
        );
        router.push("/teachers-portal/result-computation/termly");
      }
    } catch (error) {
      setShowAlert(
        {
          show: true,
          message: "An error occurred",
          type: "danger",
        },
        setTimeout(() => {
          setShowAlert({
            show: false,
            message: "",
            type: "",
          });
        }, 3000)
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <PageTitle pathname={"Student Result"} />
      <div className="row justify-content-center pt-4 my-3 ">
        <div className="col-md-7">
          <ResultForm
            showAlert={showAlert}
            studentresult={studentresult}
            setStudentResult={setStudentResult}
            submitting={submitting}
            handleSubmit={updateStudent}
            is_exam_only={studentresult.is_exam_only}
          />
        </div>
      </div>
    </div>
  );
};

export default UpdateStudent;

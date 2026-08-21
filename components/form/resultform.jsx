"use client";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import { IoArrowUndoSharp } from "react-icons/io5";
import Alert from "../Alert/Alert";

const ResultForm = ({
  showAlert,
  studentresult,
  setStudentResult,
  submitting,
  handleSubmit,
  is_exam_only = false,
}) => {
  const router = useRouter();
  const handleGoBack = () => {
    router.back();
  };

  return (
    <div className="card p-4">
      <h5 className="text-center mb-4">
        Update {studentresult.student ? studentresult.student : "Student"}
        {"'s "}
        Result
      </h5>

      <form onSubmit={handleSubmit}>
        <div className="row mb-3">
          <div className="col-md mx-0 mx-md-3 form-group">
            <label htmlFor="CA">Continuous Assessment (CA)</label>
            {is_exam_only ? (
              <div className="form-control bg-light d-flex align-items-center">
                <span className="badge bg-secondary">N/A</span>
                <span className="ms-2 text-muted">Exam-only subject</span>
              </div>
            ) : (
              <input
                type="number"
                className="form-control"
                id="CA"
                name="CA"
                value={studentresult.CA}
                onChange={(e) =>
                  setStudentResult({
                    ...studentresult,
                    CA: e.target.value,
                  })
                }
                placeholder="Enter CA score"
              />
            )}
          </div>

          <div className="col-md mx-0 mx-md-3 form-group">
            <label htmlFor="Exam">Examination</label>
            <input
              type="number"
              className="form-control"
              id="Exam"
              name="Exam"
              value={studentresult.Exam}
              onChange={(e) =>
                setStudentResult({ ...studentresult, Exam: e.target.value })
              }
              placeholder="Enter exam score"
            />
          </div>
        </div>

        <div className="row mt-3 align-items-center ">
          {showAlert.show && (
            <Alert type={showAlert.type}>{showAlert.message}</Alert>
          )}
          <div className="col-md mx-0 mx-md-3">
            <button
              type="submit"
              className="btn btn-accent-primary mt-4 w-100"
              disabled={submitting}
              onClick={handleGoBack}
            >
              <IoArrowUndoSharp className="me-3 h5" />
              back to results
            </button>
          </div>

          <div className="col-md mx-0 mx-md-3">
            <button
              type="submit"
              className="btn btn-primary mt-4 w-100"
              disabled={submitting}
            >
              {submitting ? (
                <>
                  <span
                    className="spinner-border spinner-border-sm me-2"
                    aria-hidden="true"
                  ></span>
                  <span>submitting result ...</span>
                </>
              ) : (
                "Submit Result"
              )}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default ResultForm;

import React, { useEffect, useState } from "react";
import AddIcon from "@mui/icons-material/Add";
import { useDispatch, useSelector } from "react-redux";
import { createTest } from "../../../redux/actions/facultyActions";
import Select from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";
import Spinner from "../../../utils/Spinner";
import { ADD_TEST, SET_ERRORS } from "../../../redux/actionTypes";

const Body = () => {
  const dispatch = useDispatch();
  const store = useSelector((state) => state);
  const user = JSON.parse(localStorage.getItem("user"));
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState({});
  const [value, setValue] = useState({
    subjectCode: "",
    section: "",
    year: "",
    test: "",
    totalMarks: "",
    date: "",
    department: user.result.department,
  });

  useEffect(() => {
    if (Object.keys(store.errors).length !== 0) {
      setError(store.errors);
      setValue({
        subjectCode: "",
        section: "",
        year: "",
        test: "",
        totalMarks: "",
        date: "",
        department: user.result.department,
      });
    }
  }, [store.errors]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError({});
    setLoading(true);
    dispatch(createTest(value));
  };

  useEffect(() => {
    if (store.errors || store.faculty.testAdded) {
      setLoading(false);
      if (store.faculty.testAdded) {
        setValue({
          subjectCode: "",
          section: "",
          year: "",
          test: "",
          totalMarks: "",
          date: "",
          department: user.result.department,
        });
        dispatch({ type: SET_ERRORS, payload: {} });
        dispatch({ type: ADD_TEST, payload: false });
      }
    } else {
      setLoading(true);
    }
  }, [store.errors, store.faculty.testAdded]);

  useEffect(() => {
    dispatch({ type: SET_ERRORS, payload: {} });
  }, []);

  return (
    <div className="flex-[0.8] mt-3">
      <div className="space-y-5">
        {/* Header */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-teal-500/10 border border-teal-500/20 flex items-center justify-center">
            <AddIcon className="text-teal-400" />
          </div>
          <h1 className="text-white font-semibold text-lg">Create Test</h1>
        </div>

        {/* Form Card */}
        <div className="bg-[#1e293b] border border-white/[0.07] rounded-2xl shadow-2xl p-6">
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                {/* Test Name */}
                <div className="flex flex-col">
                  <label className="text-white/70 text-sm font-semibold">
                    Test Name:
                  </label>
                  <input
                    placeholder="Test Name"
                    required
                    value={value.test}
                    onChange={(e) =>
                      setValue({ ...value, test: e.target.value })
                    }
                    className="mt-1 rounded-lg bg-gray-800 border border-white/10 text-white px-3 py-2 outline-none"
                  />
                </div>

                {/* Subject Code */}
                <div className="flex flex-col">
                  <label className="text-white/70 text-sm font-semibold">
                    Subject Code:
                  </label>
                  <input
                    placeholder="Subject Code"
                    required
                    value={value.subjectCode}
                    onChange={(e) =>
                      setValue({ ...value, subjectCode: e.target.value })
                    }
                    className="mt-1 rounded-lg bg-gray-800 border border-white/10 text-white px-3 py-2 outline-none"
                  />
                </div>

                {/* Department */}
                <div className="flex flex-col">
                  <label className="text-white/70 text-sm font-semibold">
                    Department:
                  </label>
                  <input
                    value={user.result.department}
                    disabled
                    className="mt-1 rounded-lg bg-gray-800 border border-white/10 text-white px-3 py-2 outline-none"
                  />
                </div>

                {/* Year */}
                <div className="flex flex-col">
                  <label className="text-white/70 text-sm font-semibold">
                    Year:
                  </label>
                  <Select
                    required
                    displayEmpty
                    value={value.year}
                    onChange={(e) =>
                      setValue({ ...value, year: e.target.value })
                    }
                    className="mt-1 bg-gray-800 border border-white/10 !text-white rounded-lg"
                    sx={{ height: 36 }}
                  >
                    <MenuItem value="">None</MenuItem>
                    <MenuItem value="1">1</MenuItem>
                    <MenuItem value="2">2</MenuItem>
                    <MenuItem value="3">3</MenuItem>
                    <MenuItem value="4">4</MenuItem>
                  </Select>
                </div>
              </div>

              <div className="space-y-4">
                {/* Total Marks */}
                <div className="flex flex-col">
                  <label className="text-white/70 text-sm font-semibold">
                    Total Marks:
                  </label>
                  <input
                    placeholder="Total Marks"
                    required
                    type="number"
                    value={value.totalMarks}
                    onChange={(e) =>
                      setValue({ ...value, totalMarks: e.target.value })
                    }
                    className="mt-1 rounded-lg bg-gray-800 border border-white/10 text-white px-3 py-2 outline-none"
                  />
                </div>

                {/* Date */}
                <div className="flex flex-col">
                  <label className="text-white/70 text-sm font-semibold">
                    Date:
                  </label>
                  <input
                    type="date"
                    required
                    value={value.date}
                    onChange={(e) =>
                      setValue({ ...value, date: e.target.value })
                    }
                    className="mt-1 rounded-lg bg-gray-800 border border-white/10 text-white px-3 py-2 outline-none"
                  />
                </div>

                {/* Section */}
                <div className="flex flex-col">
                  <label className="text-white/70 text-sm font-semibold">
                    Section:
                  </label>
                  <Select
                    required
                    displayEmpty
                    value={value.section}
                    onChange={(e) =>
                      setValue({ ...value, section: e.target.value })
                    }
                    className="mt-1 border border-white/10 bg-gray-800 !text-white rounded-lg"
                    sx={{ height: 36 }}
                  >
                    <MenuItem value="">None</MenuItem>
                    <MenuItem value="1">1</MenuItem>
                    <MenuItem value="2">2</MenuItem>
                    <MenuItem value="3">3</MenuItem>
                  </Select>
                </div>
              </div>
            </div>

            {/* Buttons */}
            <div className="flex gap-4">
              <button
                type="submit"
                className="px-4 py-2 bg-gradient-to-r from-teal-500 to-cyan-500 text-white font-semibold rounded-lg shadow-lg hover:from-teal-400 hover:to-cyan-400 transition-all"
              >
                Submit
              </button>
              <button
                type="button"
                onClick={() => {
                  setValue({
                    subjectCode: "",
                    section: "",
                    year: "",
                    test: "",
                    totalMarks: "",
                    date: "",
                    department: user.result.department,
                  });
                  setError({});
                }}
                className="px-4 py-2 bg-gray-700 text-white font-semibold rounded-lg hover:bg-gray-600 transition-all"
              >
                Clear
              </button>
            </div>

            {/* Loading & Errors */}
            <div className="mt-3">
              {loading && (
                <Spinner
                  message="Creating Test"
                  height={30}
                  width={150}
                  color="#111"
                  messageColor="white"
                />
              )}
              {(error.testError || error.backendError) && (
                <p className="text-red-500 mt-2">
                  {error.testError || error.backendError}
                </p>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Body;

import React, { useEffect, useState } from "react";
import BoyIcon from "@mui/icons-material/Boy";
import { useDispatch, useSelector } from "react-redux";
import {
  getStudent,
  uploadMark,
  getTest,
} from "../../../redux/actions/facultyActions";
import { MenuItem, Select } from "@mui/material";
import Spinner from "../../../utils/Spinner";
import { MARKS_UPLOADED, SET_ERRORS } from "../../../redux/actionTypes";

const Body = () => {
  const dispatch = useDispatch();
  const user = JSON.parse(localStorage.getItem("user"));

  const [error, setError] = useState({});
  const [loading, setLoading] = useState(false);
  const store = useSelector((state) => state);
  const tests = store.faculty.tests.result;
  const [marks, setMarks] = useState([]);
  const [value, setValue] = useState({
    department: "",
    year: "",
    section: "",
    test: "",
  });
  const [search, setSearch] = useState(false);

  const students = useSelector((state) => state.admin.students.result);

  useEffect(() => {
    if (Object.keys(store.errors).length !== 0) {
      setError(store.errors);
      setLoading(false);
      setValue({ department: "", year: "", section: "", test: "" });
    }
  }, [store.errors]);

  useEffect(() => {
    dispatch({ type: SET_ERRORS, payload: {} });
    setValue({ ...value, department: user.result.department });
  }, []);

  useEffect(() => {
    if (value.year !== "" && value.section !== "") {
      dispatch(getTest(value));
    }
  }, [value.year, value.section]);

  useEffect(() => {
    if (store.errors || store.faculty.marksUploaded) {
      setLoading(false);
      if (store.faculty.marksUploaded) {
        setValue({ department: "", year: "", test: "", section: "" });
        setSearch(false);
        dispatch({ type: SET_ERRORS, payload: {} });
        dispatch({ type: MARKS_UPLOADED, payload: false });
      }
    } else {
      setLoading(true);
    }
  }, [store.errors, store.faculty.marksUploaded]);

  const handleInputChange = (value, _id) => {
    const newMarks = [...marks];
    let index = newMarks.findIndex((m) => m._id === _id);
    if (index === -1) newMarks.push({ _id, value });
    else newMarks[index].value = value;
    setMarks(newMarks);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSearch(true);
    setLoading(true);
    setError({});
    dispatch(getStudent(value));
  };

  const uploadMarks = () => {
    setError({});
    dispatch(
      uploadMark(
        marks,
        value.department,
        value.section,
        value.year,
        value.test,
      ),
    );
  };

  return (
    <div className="flex-[0.8] mt-3">
      <div className="space-y-5">
        {/* Header */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-teal-500/10 border border-teal-500/20 flex items-center justify-center">
            <BoyIcon className="text-teal-400" />
          </div>
          <h1 className="text-white font-semibold text-lg">Upload Marks</h1>
        </div>

        {/* Form + Data Card */}
        <div className="bg-[#1e293b] border border-white/[0.07] rounded-2xl shadow-2xl p-6 grid grid-cols-1 md:grid-cols-4 gap-6 min-h-[25rem]">
          {/* Filters */}
          <form
            className="flex flex-col space-y-4 col-span-1"
            onSubmit={handleSubmit}
          >
            <label className="text-white/70 text-sm">Year</label>
            <Select
              required
              displayEmpty
              value={value.year}
              onChange={(e) => setValue({ ...value, year: e.target.value })}
              className="bg-gray-800 !text-white rounded-lg"
              sx={{ height: 36 }}
            >
              <MenuItem value="">None</MenuItem>
              <MenuItem value="1">1</MenuItem>
              <MenuItem value="2">2</MenuItem>
              <MenuItem value="3">3</MenuItem>
              <MenuItem value="4">4</MenuItem>
            </Select>

            <label className="text-white/70 text-sm">Section</label>
            <Select
              required
              displayEmpty
              value={value.section}
              onChange={(e) => setValue({ ...value, section: e.target.value })}
              className="bg-gray-800 !text-white rounded-lg"
              sx={{ height: 36 }}
            >
              <MenuItem value="">None</MenuItem>
              <MenuItem value="1">1</MenuItem>
              <MenuItem value="2">2</MenuItem>
              <MenuItem value="3">3</MenuItem>
            </Select>

            <label className="text-white/70 text-sm">Test</label>
            <Select
              required
              displayEmpty
              value={value.test}
              onChange={(e) => setValue({ ...value, test: e.target.value })}
              className="bg-gray-800 !text-white rounded-lg"
              sx={{ height: 36 }}
            >
              <MenuItem value="">None</MenuItem>
              {tests?.map((test, idx) => (
                <MenuItem value={test.test} key={idx}>
                  {test.test}
                </MenuItem>
              ))}
            </Select>

            <button
              type="submit"
              className="mt-4 px-4 py-2 bg-gradient-to-r from-teal-500 to-cyan-500 text-white font-semibold rounded-lg shadow-lg hover:from-teal-400 hover:to-cyan-400 transition-all"
            >
              Search
            </button>
          </form>

          {/* Students & Marks */}
          <div className="col-span-3 overflow-y-auto">
            {loading && (
              <div className="flex justify-center mt-10">
                <Spinner
                  message="Loading"
                  height={50}
                  width={150}
                  color="#111"
                  messageColor="white"
                />
              </div>
            )}

            {(error.noStudentError || error.backendError) && (
              <p className="text-red-500 text-xl font-bold mt-10">
                {error.noStudentError || error.backendError}
              </p>
            )}

            {search &&
              !loading &&
              Object.keys(error).length === 0 &&
              students?.length > 0 && (
                <div className="bg-gray-800 border border-white/[0.06] rounded-xl p-4 mt-4">
                  <div className="grid grid-cols-8 gap-2 text-white/70 font-semibold">
                    <span>Sr no.</span>
                    <span className="col-span-2">Name</span>
                    <span className="col-span-2">Username</span>
                    <span>Section</span>
                    <span className="col-span-2">Marks</span>
                  </div>

                  {students.map((stu, idx) => (
                    <div
                      key={idx}
                      className="grid grid-cols-8 gap-2 items-center mt-2"
                    >
                      <span>{idx + 1}</span>
                      <span className="col-span-2">{stu.name}</span>
                      <span className="col-span-2">{stu.username}</span>
                      <span>{stu.section}</span>
                      <input
                        type="text"
                        value={
                          marks.find((m) => m._id === stu._id)?.value || ""
                        }
                        onChange={(e) =>
                          handleInputChange(e.target.value, stu._id)
                        }
                        className="col-span-2 px-2 py-1 rounded-lg bg-gray-700 border border-white/10 text-white outline-none"
                      />
                    </div>
                  ))}
                </div>
              )}

            {search &&
              Object.keys(error).length === 0 &&
              students?.length > 0 && (
                <button
                  onClick={uploadMarks}
                  className="mt-4 ml-auto block px-6 py-2 bg-gradient-to-r from-teal-500 to-cyan-500 text-white font-semibold rounded-lg shadow-lg hover:from-teal-400 hover:to-cyan-400 transition-all"
                >
                  Upload Marks
                </button>
              )}

            {(error.examError || error.backendError) && (
              <p className="text-red-500 text-xl font-bold mt-4">
                {error.examError || error.backendError}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Body;

import React, { useEffect, useState } from "react";
import BoyIcon from "@mui/icons-material/Boy";
import { useDispatch, useSelector } from "react-redux";
import {
  getStudent,
  markAttendance,
} from "../../../redux/actions/facultyActions";
import { MenuItem, Select } from "@mui/material";
import Spinner from "../../../utils/Spinner";
import * as classes from "../../../utils/styles";
import { ATTENDANCE_MARKED, SET_ERRORS } from "../../../redux/actionTypes";
import { getSubject } from "../../../redux/actions/adminActions";

const Body = () => {
  const dispatch = useDispatch();
  const user = JSON.parse(localStorage.getItem("user"));
  const departments = useSelector((state) => state.admin.allDepartment);
  const subjects = useSelector((state) => state.admin.subjects.result);
  const students = useSelector((state) => state.admin.students.result);
  const store = useSelector((state) => state);

  const [value, setValue] = useState({ department: "", year: "", section: "" });
  const [subjectName, setSubjectName] = useState("");
  const [checkedValue, setCheckedValue] = useState([]);
  const [error, setError] = useState({});
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState(false);

  useEffect(() => {
    if (Object.keys(store.errors).length !== 0) {
      setError(store.errors);
      setLoading(false);
      setValue({ department: "", year: "", section: "" });
    }
  }, [store.errors]);

  useEffect(() => {
    dispatch({ type: SET_ERRORS, payload: {} });
  }, []);

  const handleInputChange = (e) => {
    const tempCheck = [...checkedValue];
    if (e.target.checked) tempCheck.push(e.target.value);
    else tempCheck.splice(tempCheck.indexOf(e.target.value), 1);
    setCheckedValue(tempCheck);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSearch(true);
    setLoading(true);
    setError({});
    dispatch(getStudent(value));
    dispatch(getSubject({ department: value.department, year: value.year }));
  };

  const uploadAttendance = () => {
    setError({});
    dispatch(
      markAttendance(
        checkedValue,
        subjectName,
        value.department,
        value.year,
        value.section,
      ),
    );
  };

  useEffect(() => {
    if (store.errors || store.faculty.attendanceUploaded) {
      setLoading(false);
      if (store.faculty.attendanceUploaded) {
        setValue({ department: "", year: "", section: "" });
        setSearch(false);
        setSubjectName("");
        dispatch({ type: SET_ERRORS, payload: {} });
        dispatch({ type: ATTENDANCE_MARKED, payload: false });
      }
    } else {
      setLoading(true);
    }
  }, [store.errors, store.faculty.attendanceUploaded]);

  useEffect(() => {
    if (students?.length !== 0) setLoading(false);
  }, [students]);

  return (
    <div className="flex-[0.8] mt-3">
      <div className="space-y-5">
        <div className="flex text-gray-400 items-center space-x-2">
          <div className="w-8 h-8 rounded-lg bg-teal-500/10 border border-teal-500/20 flex items-center justify-center">
            <BoyIcon className="text-teal-400" />
          </div>
          <h1 className="text-white font-semibold text-lg">All Students</h1>
        </div>

        {/* Search/Filter Card */}
        <div className="bg-[#1e293b] border border-white/10 rounded-2xl p-6 grid grid-cols-4 gap-6 min-h-[25rem]">
          <form
            className="flex flex-col space-y-4 col-span-1"
            onSubmit={handleSubmit}
          >
            <label className="text-white/60 font-semibold">Department</label>
            <Select
              required
              displayEmpty
              sx={{ height: 36, width: "100%", color: "white" }}
              value={value.department}
              onChange={(e) =>
                setValue({ ...value, department: e.target.value })
              }
            >
              <MenuItem value="">None</MenuItem>
              {departments?.map((dp, idx) => (
                <MenuItem key={idx} value={dp.department}>
                  {dp.department}
                </MenuItem>
              ))}
            </Select>

            <label className="text-white/60 font-semibold">Year</label>
            <Select
              required
              displayEmpty
              sx={{ height: 36, width: "100%", color: "white" }}
              value={value.year}
              onChange={(e) => setValue({ ...value, year: e.target.value })}
            >
              <MenuItem value="">None</MenuItem>
              <MenuItem value="1">1</MenuItem>
              <MenuItem value="2">2</MenuItem>
              <MenuItem value="3">3</MenuItem>
              <MenuItem value="4">4</MenuItem>
            </Select>

            <label className="text-white/60 font-semibold">Section</label>
            <Select
              required
              displayEmpty
              sx={{ height: 36, width: "100%", color: "white" }}
              value={value.section}
              onChange={(e) => setValue({ ...value, section: e.target.value })}
            >
              <MenuItem value="">None</MenuItem>
              <MenuItem value="1">1</MenuItem>
              <MenuItem value="2">2</MenuItem>
              <MenuItem value="3">3</MenuItem>
            </Select>

            <button
              className={`${classes.adminFormSubmitButton} w-full`}
              type="submit"
            >
              Search
            </button>
          </form>

          {/* Students Table */}
          <div className="col-span-3 overflow-y-auto">
            <div className={classes.loadingAndError}>
              {loading && (
                <Spinner
                  message="Loading"
                  height={50}
                  width={150}
                  color="#111"
                  messageColor="blue"
                />
              )}
              {(error.noStudentError || error.backendError) && (
                <p className="text-red-500 text-lg font-bold">
                  {error.noStudentError || error.backendError}
                </p>
              )}
            </div>

            {search &&
              !loading &&
              Object.keys(error).length === 0 &&
              students?.length !== 0 && (
                <div
                  className={`${classes.adminData} h-[20rem] overflow-y-auto`}
                >
                  <div className="grid grid-cols-7 text-white/50 font-semibold gap-2">
                    <span className="col-span-1">Select</span>
                    <span className="col-span-1">Sr no.</span>
                    <span className="col-span-2">Name</span>
                    <span className="col-span-2">Username</span>
                    <span className="col-span-1">Section</span>
                  </div>

                  {students?.map((stu, idx) => (
                    <div
                      key={idx}
                      className="grid grid-cols-7 gap-2 items-center mt-2 bg-gray-700/20 p-2 rounded-lg"
                    >
                      <input
                        type="checkbox"
                        value={stu._id}
                        onChange={handleInputChange}
                        className="col-span-1 w-5 h-5"
                      />
                      <span className="col-span-1">{idx + 1}</span>
                      <span className="col-span-2 truncate">{stu.name}</span>
                      <span className="col-span-2 truncate">
                        {stu.username}
                      </span>
                      <span className="col-span-1">{stu.section}</span>
                    </div>
                  ))}
                </div>
              )}

            {/* Subject + Mark Button */}
            {search && Object.keys(error).length === 0 && (
              <div className="flex items-center space-x-4 mt-4">
                <label className="text-white font-semibold">Subject</label>
                <Select
                  required
                  displayEmpty
                  sx={{ height: 36, width: 224, color: "white" }}
                  value={subjectName}
                  onChange={(e) => setSubjectName(e.target.value)}
                >
                  <MenuItem value="">None</MenuItem>
                  {subjects?.map((dp, idx) => (
                    <MenuItem key={idx} value={dp.subjectName}>
                      {dp.subjectName}
                    </MenuItem>
                  ))}
                </Select>
                <button
                  onClick={uploadAttendance}
                  className={`${classes.adminFormSubmitButton} bg-emerald-500`}
                >
                  Mark
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Body;

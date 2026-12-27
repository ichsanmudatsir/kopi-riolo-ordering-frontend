import React, { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { BASE_SIGNIN_USER } from "../utils/constant";
import axios from 'axios';
import { storeAuth } from "../utils/auth";
import { useStateValue } from "../context/StateProvider";
import { actionType } from "../context/reducer";

function LoadingScreen() {
  const { id } = useParams(); // table number from the QR code link

  const [, dispatch] = useStateValue();

  const navigate = useNavigate();

  const loginUser = async () => {
    await axios.post(BASE_SIGNIN_USER, {
      table: id
    }).then((res) => {
      storeAuth(res.data);
      dispatch({
        type: actionType.SET_TABLEID,
        tableId: id,
      });
    });
    navigate('/');
  }

  useEffect(() => {
    loginUser();
  }, []);

  return (
    <div>
      <div className="relative h-screen bg-orange-800">
        <div className='absolute inset-0 flex items-center justify-center'>
          <p className="text-white font-bold text-center text-2xl">Selamat Datang</p>
        </div>
      </div>
    </div>
  );
}

export default LoadingScreen;
"use client";
import React from 'react';
import { useForm } from 'react-hook-form';
import API from '../src/services/api';
import { useRouter } from 'next/router';
import { useContext, useEffect } from 'react';
import AuthContext from '../src/context/AuthContext';
import 'bootstrap/dist/css/bootstrap.min.css';
import { FaUserAlt, FaLock } from 'react-icons/fa';

export default function Login() {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const router = useRouter();
  const { user, loading, login } = useContext(AuthContext);

  useEffect(() => {
    if (!loading && user) router.replace('/dashboard');
  }, [user, loading, router]);

  const onSubmit = async (data:any) => {
    try {
      const res = await API.post('/auth/login', data);
      const { token } = res.data;
      login(token);
      router.push('/dashboard');
    } catch (err:any) {
      alert(err?.response?.data?.message || 'Login failed');
    }
  };

  if (loading) return <div style={{paddingTop:'120px', textAlign:'center'}}>Loading…</div>;

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
      <form onSubmit={handleSubmit(onSubmit)} className="p-5 shadow rounded bg-white w-100" style={{ maxWidth: '400px' }}>
        <h2 className="text-center mb-4">Login</h2>

        <div className="mb-3 input-group">
          <span className="input-group-text"><FaUserAlt /></span>
          <input
            {...register('email', { required: 'Email is required' })}
            placeholder="Email"
            className="form-control"
          />
        </div>
        {errors.email && <p className="text-danger">{errors.email.message}</p>}

        <div className="mb-3 input-group">
          <span className="input-group-text"><FaLock /></span>
          <input
            {...register('password', { required: 'Password is required' })}
            placeholder="Password"
            type="password"
            className="form-control"
          />
        </div>
        {errors.password && <p className="text-danger">{errors.password.message}</p>}

        <button className="btn btn-danger w-100">Login</button>
      </form>
    </div>
  );
}

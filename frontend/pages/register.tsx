"use client";
import React from 'react';
import { useForm } from 'react-hook-form';
import API from '../src/services/api';
import { useRouter } from 'next/router';
import 'bootstrap/dist/css/bootstrap.min.css';
import { FaUserAlt, FaLock, FaEnvelope } from 'react-icons/fa';

export default function Register() {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const router = useRouter();

  const onSubmit = async (data: any) => {
    try {
      await API.post('/auth/register', data);
      alert('Registration successful!');
      router.push('/login');
    } catch (err: any) {
      alert(err?.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
      <form onSubmit={handleSubmit(onSubmit)} className="p-5 shadow rounded bg-white w-100" style={{ maxWidth: '400px' }}>
        <h2 className="text-center mb-4">Register</h2>

        <div className="mb-3 input-group">
          <span className="input-group-text"><FaUserAlt /></span>
          <input
            {...register('name', { required: 'Name is required' })}
            placeholder="Name"
            className="form-control"
          />
        </div>
        {errors.name && <p className="text-danger">{errors.name.message}</p>}

        <div className="mb-3 input-group">
          <span className="input-group-text"><FaEnvelope /></span>
          <input
            {...register('email', { required: 'Email is required' })}
            placeholder="Email"
            type="email"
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

        <button className="btn btn-danger w-100">Register</button>
      </form>
    </div>
  );
}

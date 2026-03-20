import React from 'react'

const InputForm = ({ placeholder = 'Nhập text', value, onChange, type = 'text', className = '' }) => {
  return (
    <input
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className={`w-full border-b border-gray-300 bg-transparent py-3 pr-10 text-base outline-none placeholder:text-gray-400 focus:border-blue-300 focus:bg-blue-50 ${className}`}
    />
  )
}

export default InputForm
import React, { useEffect, useState } from 'react'
import ButtonComponent from '../../../components/ButtonComponent/ButtonComponent'
import InputForm from '../../../components/InputForm/InputForm'
import { EyeFilled, EyeInvisibleFilled } from '@ant-design/icons'
import { useNavigate } from 'react-router-dom'
import * as UserService from '../../../services/UserService'
import { useMutationHooks } from '../../../hooks/useMutationHook'
import Loading from '../../../components/LoadingComponent/Loading'
import * as message from '../../../components/Message/Message'
import { useForm, Controller } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'

const schema = yup.object().shape({
  email: yup.string().required('Email là bắt buộc').email('Email không hợp lệ'),
  password: yup.string().required('Mật khẩu là bắt buộc').min(6, 'Tối thiểu 6 ký tự'),
  confirmPassword: yup
    .string()
    .oneOf([yup.ref('password'), null], 'Xác nhận mật khẩu không khớp')
    .required('Xác nhận mật khẩu là bắt buộc'),
})

const SignUpPage = () => {
  const navigate = useNavigate()
  const [isShowPassword, setIsShowPassword] = useState(false)
  const [isShowConfirmPassword, setIsShowConfirmPassword] = useState(false)

  const {
    control,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm({
    resolver: yupResolver(schema),
    mode: 'onBlur',
    defaultValues: {
      email: '',
      password: '',
      confirmPassword: '',
    },
  })

  const mutation = useMutationHooks(data => UserService.signupUser(data))
  const { data, isLoading, isSuccess, isError } = mutation

  useEffect(() => {
    if (isSuccess) {
      message.success('Đăng ký thành công')
      navigate('/sign-in')
    } else if (isError) {
      message.error('Đăng ký thất bại')
    }
  }, [isSuccess, isError, navigate])

  const onSubmit = values => {
    mutation.mutate(values)
  }

  return (
    <div className="flex items-center justify-center" style={{ background: 'rgba(0, 0, 0, 0.53)', minHeight: '100vh' }}>
      <div className="w-[800px] h-[500px] flex rounded-[6px] overflow-hidden" style={{ background: '#fff' }}>
        <div className="flex-1 flex flex-col" style={{ padding: '40px 45px 32px' }}>
          <h1 className="text-[32px] font-bold text-[#000] mb-2">Xin chào</h1>
          <p className="text-[15px] text-[#000] mb-8">Đăng nhập vào tạo tài khoản</p>

          <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-3">
            <div>
              <Controller
                name="email"
                control={control}
                render={({ field }) => (
                  <InputForm
                    {...field}
                    placeholder="abc@gmail.com"
                    className="border-b border-[#d9d9d9] rounded-none"
                    style={{ padding: '8px 0', backgroundColor: 'transparent' }}
                  />
                )}
              />
              {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>}
            </div>

            <div className="relative">
              <Controller
                name="password"
                control={control}
                render={({ field }) => (
                  <InputForm
                    {...field}
                    placeholder="password"
                    type={isShowPassword ? 'text' : 'password'}
                    className="border-b border-[#d9d9d9] rounded-none pr-9"
                    style={{ padding: '8px 0', backgroundColor: 'transparent' }}
                  />
                )}
              />
              <span
                onClick={() => setIsShowPassword(!isShowPassword)}
                className="absolute right-2 top-2 text-[#333] cursor-pointer"
              >
                {isShowPassword ? <EyeFilled /> : <EyeInvisibleFilled />}
              </span>
              {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>}
            </div>

            <div className="relative">
              <Controller
                name="confirmPassword"
                control={control}
                render={({ field }) => (
                  <InputForm
                    {...field}
                    placeholder="confirm password"
                    type={isShowConfirmPassword ? 'text' : 'password'}
                    className="border-b border-[#d9d9d9] rounded-none pr-9"
                    style={{ padding: '8px 0', backgroundColor: 'transparent' }}
                  />
                )}
              />
              <span
                onClick={() => setIsShowConfirmPassword(!isShowConfirmPassword)}
                className="absolute right-2 top-2 text-[#333] cursor-pointer"
              >
                {isShowConfirmPassword ? <EyeFilled /> : <EyeInvisibleFilled />}
              </span>
              {errors.confirmPassword && <p className="text-red-500 text-sm mt-1">{errors.confirmPassword.message}</p>}
            </div>

            {data?.status === 'ERR' && <span className="text-red-500 text-sm mt-2">{data?.message}</span>}

            <div className="mt-10">
              <Loading isLoading={isLoading}>
                <ButtonComponent
                  disabled={!isValid || isLoading}
                  type="submit"
                  styleButton={{
                    background: '#ff3945',
                    height: '48px',
                    width: '100%',
                    border: 'none',
                    borderRadius: '4px',
                  }}
                  textbutton={'Đăng ký'}
                  styleTextButton={{ color: '#fff', fontSize: '15px', fontWeight: 700 }}
                />
              </Loading>
            </div>
          </form>

          <p className="mt-4 text-[13px]">
            Bạn đã có tài khoản?{' '}
            <span className="text-[#0d5cb6] cursor-pointer hover:underline" onClick={() => navigate('/sign-in')}>
              Đăng nhập
            </span>
          </p>
        </div>

        <div
          className="w-[300px] flex items-center justify-center"
          style={{ background: 'linear-gradient(136deg, rgb(240, 248, 255) -1%, rgb(219, 238, 255) 85%)' }}
        >
          <div className="text-center">
            <h4 className="text-[17px] font-bold text-[#0d5cb6] mb-1">Chào mừng đến với studyhard</h4>
            <p className="text-[13px] text-[#0d5cb6]">Mời bạn đăng ký!</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default SignUpPage

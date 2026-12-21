import { TextField, Button } from '@mui/material'
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { getAuth, createUserWithEmailAndPassword, sendEmailVerification, GoogleAuthProvider, signInWithPopup, updateProfile } from "firebase/auth";
import toast, { Toaster } from 'react-hot-toast';
import { FiEye, FiEyeOff, FiCheckCircle } from "react-icons/fi";
import { ColorRing } from 'react-loader-spinner';
import { FcGoogle } from "react-icons/fc";
import AvatarImage from '../assets/Avatar.png';

const EMAIL_REGEX = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/
const PASSWORD_REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@.#$!%*?&])[A-Za-z\d@.#$!%*?&]{8,16}$/

// MUI field styling shared across the form
const fieldSx = {
  '& .MuiOutlinedInput-root': {
    borderRadius: '12px',
    backgroundColor: '#fff',
    '& fieldset': { borderColor: '#d9d3f2' },
    '&:hover fieldset': { borderColor: '#9b84ee' },
    '&.Mui-focused fieldset': { borderColor: '#6031d7', borderWidth: '2px' },
  },
  '& .MuiInputLabel-root.Mui-focused': { color: '#6031d7' },
}

const buttonSx = {
  borderRadius: '12px',
  py: 1.4,
  textTransform: 'none',
  fontSize: '1rem',
  fontWeight: 700,
  backgroundColor: '#6031d7',
  boxShadow: 'none',
  '&:hover': { backgroundColor: '#4d24b3', boxShadow: 'none' },
}

const Registation = () => {
  const navigate = useNavigate()
  const auth = getAuth();
  const [username, setUsername] = useState('')
  const [Email, setEmail] = useState('')
  const [Password, setPassword] = useState('')
  const [ConfirmPassword, setConfirmPassword] = useState('')
  const [usernameError, setUsernameError] = useState('')
  const [emailError, setEmailError] = useState('')
  const [passwordError, setPasswordError] = useState('')
  const [confirmPasswordError, setConfirmPasswordError] = useState('')
  const [showpassword, setShowPassword] = useState(false)
  const [showconfirmpassword, setShowConfirmPassword] = useState(false)
  const [loader, setLoader] = useState(false)

  const handleUsername = (e) => {
    setUsername(e.target.value)
    setUsernameError("")
  }
  const handleEmail = (e) => {
    setEmail(e.target.value)
    setEmailError("")
  }
  const handlePassword = (e) => {
    setPassword(e.target.value)
    setPasswordError("")
  }
  const handleConfirmPassword = (e) => {
    setConfirmPassword(e.target.value)
    setConfirmPasswordError("")
  }

  const handlesignup = () => {
    if (!username) {
      setUsernameError("Enter your username")
    }
    if (!Email) {
      setEmailError("Enter your email")
    } else if (!EMAIL_REGEX.test(Email)) {
      setEmailError("Please enter valid email")
    }
    if (!Password) {
      setPasswordError("Enter your password")
    } else if (!PASSWORD_REGEX.test(Password)) {
      setPasswordError("Please enter password between 8 and 16 characters using lowercase, uppercase, number and special character")
    }
    if (!ConfirmPassword) {
      setConfirmPasswordError("Enter your Confirm password")
    } else if (Password !== ConfirmPassword) {
      setConfirmPasswordError("Password dosen't match")
    }

    if (username && Email && EMAIL_REGEX.test(Email) && Password && ConfirmPassword && PASSWORD_REGEX.test(Password) && Password === ConfirmPassword) {
      setLoader(true)
      createUserWithEmailAndPassword(auth, Email, Password)
        .then((userCredential) => {
          sendEmailVerification(auth.currentUser)
          updateProfile(auth.currentUser, {
            displayName: username,
            photoURL: AvatarImage
          })
          .then(()=>{
            toast.success("Registration successful");
            setTimeout(() => {
            navigate("/login");
          }, 1000);
          })
          
        })
        .catch((error) => {
          setLoader(false)
          if (error.code.includes("already-in-use")) {
            toast.error("Account already exist. Please login");
          }
        });
    }
  }

  const handlegoogle = () => {
    const provider = new GoogleAuthProvider();
    signInWithPopup(auth, provider)
      .then((result) => {
        navigate("/login")
      })
  }

  const ErrorText = ({ children }) => (
    <p className='-mt-2 pl-1 text-sm font-medium text-rose-600'>{children}</p>
  )

  const EyeIcon = ({ shown, onToggle }) => {
    const Icon = shown ? FiEye : FiEyeOff
    return (
      <Icon
        onClick={onToggle}
        className='absolute top-1/2 right-4 -translate-y-1/2 cursor-pointer text-xl text-[#6b5fa8] hover:text-[#6031d7]'
      />
    )
  }

  return (
    <section className=' bg-[#f4f1fc] '>


      {/* Form panel */}
      <div className='flex h-screen items-center justify-center px-5 py-10'>
        <div className='w-150'>
          <h1 className='text-3xl font-extrabold tracking-tight text-[#241556]'>Sign up</h1>
          <p className='mt-2 mb-8 text-[#6b5fa8]'>Fill in your details to get started.</p>

          <div className='flex flex-col gap-y-5'>
            <TextField onChange={handleUsername} label="Username" variant="outlined" fullWidth sx={fieldSx} />
            {usernameError && <ErrorText>{usernameError}</ErrorText>}

            <TextField onChange={handleEmail} label="Email" variant="outlined" fullWidth sx={fieldSx} />
            {emailError && <ErrorText>{emailError}</ErrorText>}

            <div className='relative'>
              <TextField onChange={handlePassword} label="Password" variant="outlined" type={showpassword ? "text" : "password"} fullWidth sx={fieldSx} />
              <EyeIcon shown={showpassword} onToggle={() => setShowPassword(!showpassword)} />
            </div>
            {passwordError && <ErrorText>{passwordError}</ErrorText>}

            <div className='relative'>
              <TextField onChange={handleConfirmPassword} label="Confirm password" variant="outlined" type={showconfirmpassword ? "text" : "password"} fullWidth sx={fieldSx} />
              <EyeIcon shown={showconfirmpassword} onToggle={() => setShowConfirmPassword(!showconfirmpassword)} />
            </div>
            {confirmPasswordError && <ErrorText>{confirmPasswordError}</ErrorText>}

            {loader ? (
              <div className='flex justify-center'>
                <ColorRing
                  visible={true}
                  height="64"
                  width="64"
                  ariaLabel="color-ring-loading"
                  wrapperStyle={{}}
                  wrapperClass="color-ring-wrapper"
                  colors={['#6031d7', '#7b55e6', '#9b84ee', '#b9a8f5', '#d9d3f2']}
                />
              </div>
            ) : (
              <Button onClick={handlesignup} variant="contained" fullWidth sx={buttonSx}>Create account</Button>
            )}
            <Toaster />

            <div className='flex items-center gap-3 text-sm font-medium text-[#8a7fbd]'>
              <span className='h-px flex-1 bg-[#d9d3f2]' />
              or
              <span className='h-px flex-1 bg-[#d9d3f2]' />
            </div>

            <button
              type='button'
              onClick={handlegoogle}
              className='flex items-center justify-center gap-x-3 rounded-xl border-2 border-[#d9d3f2] bg-white py-3 font-semibold text-[#241556] transition-colors hover:border-[#6031d7] hover:bg-[#faf8ff] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6031d7] cursor-pointer'
            >
              <FcGoogle className='text-2xl' />
              Continue with Google
            </button>

            <p className='text-center text-[#6b5fa8]'>
              Already have an account?{' '}
              <Link to="/login" className='font-bold text-[#6031d7] hover:underline'>Login</Link>
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Registation
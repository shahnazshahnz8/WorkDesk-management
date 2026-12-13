import React, { useState } from 'react'
import { TextField, Button } from '@mui/material'
import { Link, useNavigate } from 'react-router-dom'
import { getAuth, signInWithEmailAndPassword, GoogleAuthProvider, signInWithPopup, sendPasswordResetEmail } from "firebase/auth";
import toast, { Toaster } from 'react-hot-toast';
import { FiEye, FiEyeOff, FiLock } from "react-icons/fi";
import { ColorRing } from 'react-loader-spinner';
import { FcGoogle } from "react-icons/fc";
import Modal from '@mui/material/Modal';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { useDispatch } from 'react-redux';
import { activeuser } from '../slices/ControlRouteSlice';

const EMAIL_REGEX = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/
const PASSWORD_REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@.#$!%*?&])[A-Za-z\d@.#$!%*?&]{8,16}$/

const modalStyle = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 'min(420px, 90vw)',
  bgcolor: 'background.paper',
  borderRadius: '20px',
  boxShadow: '0 24px 60px rgba(36, 21, 86, 0.25)',
  p: 4,
  outline: 'none',
};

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

const ghostButtonSx = {
  borderRadius: '12px',
  py: 1.2,
  textTransform: 'none',
  fontWeight: 700,
  color: '#6031d7',
  borderColor: '#d9d3f2',
  '&:hover': { borderColor: '#6031d7', backgroundColor: '#faf8ff' },
}

const Login = () => {
  const navigate = useNavigate()
  const auth = getAuth();
  const dispatch = useDispatch()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [emailError, setEmailError] = useState('')
  const [passwordError, setPasswordError] = useState('')
  const [showpassword, setShowPassword] = useState(false)
  const [loader, setLoader] = useState(false)
  const [resetEmail, setResetEmail] = useState("")

  // -----------------Modal useState------------------
  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);
  // -----------------Modal useState------------------

  const handleLogin = () => {
    if (!email) {
      setEmailError("Enter your email")
    } else if (!EMAIL_REGEX.test(email)) {
      setEmailError("Please enter valid email")
    }

    if (!password) {
      setPasswordError("Enter your password")
    } else if (!PASSWORD_REGEX.test(password)) {
      setPasswordError("Please enter password between 8 and 16 characters using lowercase, uppercase, number and special character")
    }

    if (email && password) {
      setLoader(true)
      signInWithEmailAndPassword(auth, email, password)
        .then((userCredential) => {
          dispatch(activeuser(userCredential.user))
          console.log(userCredential.user)
          if (userCredential.user.emailVerified) {
            toast.success("Login successfull")
            setTimeout(() => {
              navigate("/home")
            }, 1000)
          } else {
            setLoader(false)
            toast.error("Verify your email")
          }
        })
        .catch((error) => {
          const errorCode = error.code;
          setLoader(false)
          if (errorCode.includes("auth/invalid-credential")) {
            toast.error("Invalid Credential")
          } else {
            toast.error("Invalid Credential")
          }
        });
    }
  }

  const handleEmail = (e) => {
    setEmail(e.target.value)
    setEmailError("")
  }
  const handlepassword = (e) => {
    setPassword(e.target.value)
    setPasswordError("")
  }
  const handlegoogle = () => {
    const provider = new GoogleAuthProvider();
    signInWithPopup(auth, provider)
      .then((result) => {
        navigate("/home")
      })
  }
  const handleSent = () => {
    sendPasswordResetEmail(auth, resetEmail)
      .then(() => {
        toast.success("Check your email for reset password")
        handleClose()
      })
      .catch((error) => {
        const errorCode = error.code;
        toast.error("Could not send reset email")
      });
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
      {/* Brand panel */}
      {/* <aside className='relative hidden overflow-hidden bg-[#241556] px-14 py-16 text-white lg:flex lg:flex-col lg:justify-between'>
        <div className='absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#6031d7]/50 blur-3xl' />
        <div className='absolute -bottom-32 -left-20 h-96 w-96 rounded-full bg-[#9b84ee]/30 blur-3xl' />

        <p className='relative text-2xl font-extrabold tracking-tight'>WorkDesk</p>

        <div className='relative'>
          <div className='mb-8 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-2xl text-[#d9d3f2]'>
            <FiLock />
          </div>
          <h2 className='max-w-md text-5xl font-extrabold leading-tight tracking-tight'>
            Good to see you again.
          </h2>
          <p className='mt-6 max-w-sm text-lg text-[#d9d3f2]'>
            Log in with your email or Google account to continue.
          </p>
        </div>

        <p className='relative text-sm text-[#a99ddb]'>Forgot your password? Use the reset link on the form.</p>
      </aside> */}

      {/* Form panel */}
      <div className='flex h-screen items-center justify-center px-5 py-10'>
        <div className='w-[600px]'>
          <h1 className='text-3xl font-extrabold tracking-tight text-[#241556]'>Login</h1>
          <p className='mt-2 mb-8 text-[#6b5fa8]'>Enter your email and password to continue.</p>

          <div className='flex flex-col gap-y-5'>
            <TextField label="Email" variant="outlined" onChange={handleEmail} fullWidth sx={fieldSx} />
            {emailError && <ErrorText>{emailError}</ErrorText>}

            <div className='relative'>
              <TextField onChange={handlepassword} label="Password" variant="outlined" type={showpassword ? "text" : "password"} fullWidth sx={fieldSx} />
              <EyeIcon shown={showpassword} onToggle={() => setShowPassword(!showpassword)} />
            </div>
            {passwordError && <ErrorText>{passwordError}</ErrorText>}

            <button
              type='button'
              onClick={handleOpen}
              className='-mt-2 self-end text-sm font-semibold text-[#6031d7] hover:underline cursor-pointer'
            >
              Forgot password?
            </button>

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
              <Button onClick={handleLogin} variant="contained" fullWidth sx={buttonSx}>Login</Button>
            )}

            <Modal
              open={open}
              onClose={handleClose}
              aria-labelledby="modal-modal-title"
              aria-describedby="modal-modal-description"
            >
              <Box sx={modalStyle}>
                <Typography id="modal-modal-title" variant="h6" component="h2" sx={{ fontWeight: 800, color: '#241556' }}>
                  Reset your password
                </Typography>
                <Typography id="modal-modal-description" sx={{ mt: 1.5, color: '#6b5fa8' }}>
                  Enter your email and we will send you a reset link.
                </Typography>
                <TextField onChange={(e) => setResetEmail(e.target.value)} label="Email" variant="outlined" sx={{ ...fieldSx, mt: 3, width: "100%" }} />
                <div className='flex gap-x-3 pt-5'>
                  <Button onClick={handleSent} variant="contained" fullWidth sx={buttonSx}>Send link</Button>
                  <Button onClick={handleClose} variant="outlined" fullWidth sx={ghostButtonSx}>Cancel</Button>
                </div>
              </Box>
            </Modal>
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
              Don't have an account?{' '}
              <Link to="/" className='font-bold text-[#6031d7] hover:underline'>Sign Up</Link>
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Login
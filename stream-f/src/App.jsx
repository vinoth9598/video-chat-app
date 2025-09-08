import { Routes , Route, Navigate} from 'react-router-dom';
import HomePage from './Components/HomePage.jsx';
import SignupPage from './Components/SignupPage';
import LoginPage from './Components/LoginPage';
import CallPage from './Components/CallPage';
import ChatPage from './Components/ChatPage';
import OnboardingPage from './Components/OnboardingPage';
import { Toaster } from 'react-hot-toast';
import PageLoader from './Pages/PageLoader';
import UseAuthUser from './hooks/UseAuthUser';
import Layout from './Pages/Layout';
import { useThemeStore } from './Store/useThemeStore';
import Notification from './Components/Notification.jsx' ;

function App() {
 
  // tanstack query crash course

  const {isLoading, authUser} = UseAuthUser() ;
  const { theme } = useThemeStore() ;

  const isAuthenticated = Boolean(authUser) ;
  const isOnboarded = authUser?.isOnboarded ;

  if (isLoading) return <PageLoader/>

  return (
    <div className='h-screen' data-theme={theme}>
      
     <Routes>
        <Route path='/' element={
          isAuthenticated && isOnboarded ? (
            <Layout showSidebar={true}>
              <HomePage />
            </Layout>
          ) : (
          <Navigate to={!isAuthenticated ? "/login" : "/onboarding"}/>
          )}/>
        <Route path='/signup' element={!isAuthenticated ? <SignupPage/> : <Navigate to={isOnboarded ? "/" :"/onboarding" }/>}/>
        <Route path='/login' element={
            !isAuthenticated ? <LoginPage/> : <Navigate to={isOnboarded ? "/" :"/onboarding" }/> }
        />
        <Route 
          path='/notifications' 
          element={isAuthenticated && isOnboarded ? (
              <Layout showSidebar={true}>
                <Notification/>
              </Layout>
            ):(
              <Navigate to={!isAuthenticated ? "/login": "/onboarding"}/>
            ) }
        />
        <Route path='/call/:id' element={
          isAuthenticated && isOnboarded ?(
            <CallPage/>
          ) :(
            <Navigate to={!isAuthenticated ? "/login" : "/onboarding"}/>
          ) 
          }
        />

        <Route path='/chat/:id' element={
          isAuthenticated && isOnboarded ? (
            <Layout showSidebar={false}>
              <ChatPage/>
            </Layout>
          ):(
            <Navigate to={!isAuthenticated ? "/login":"/onboarding"}/>
          )
        }/>

        <Route path='/onboarding' element={
          isAuthenticated ? (
            !isOnboarded ? (
              <OnboardingPage/>
            ) :(
              <Navigate to='/'/>
            )

          ) : (
              <Navigate to='/login'/> 
            )
          
        }/>
     </Routes>

     <Toaster/>
    </div>
  )
}

export default App ;
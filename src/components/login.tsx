export default function LoginFunction() {
    return (
        <div>
            <h1 className="logo-text">86</h1>
            <div className="login-container">
                <h1 className="inside-title">Recipe Management</h1>
                
                <form method="POST" action="/api/login">

                <input type="text" name="username" placeholder="Username" required autoComplete="off" />
                <input type="password" name="password" placeholder="Password" required autoComplete="off" />

                <button type="submit">Login</button>
                </form>

                <p className="auth-link"><a href="/forgot-password">Forgot password?</a></p>
                <p className="auth-link">Don't have an account? <a href="/register">Sign up</a></p>
            </div>
        </div>
       
        
    )
}
import './App.css';
import { HashRouter, NavLink, Route, Routes, useParams, Outlet } from 'react-router-dom';

const Todo = () => {
  return <p>這是 Todo 頁面</p>;
};
const Login = () => {
  return <p>這是登入頁面</p>;
};
const Register = () => {
  return <p>這是註冊頁面</p>;
};

// 父層
const Post = () => {
  return <div>
    <h3>Post 頁面</h3>
    <Outlet />
  </div> 
};

// 子層
const PostId = () => {
  let param = useParams();
  return <p>Post Id:{param.postId}</p>
};

function App() {
  return (
    <div className="container">
      <HashRouter>
        <div className="nav-link">
          <NavLink to="/">
            <p>回到首頁</p>
          </NavLink>
          <NavLink to="/register">
            <p>註冊頁面</p>
          </NavLink>
          <NavLink to="/login">
            <p>登入頁面</p>
          </NavLink>
          <NavLink to="/todo">
            <p>Todo 頁面</p>
          </NavLink>
          <NavLink to="/post">
            <p>Post 詳細頁面</p>
          </NavLink>
        </div>
        {/* Routes, Route 練習區 */}
        <Routes>
          <Route 
            path="/" 
            element={
              <main>
                <p>首頁</p>
              </main>
            } 
          />
          <Route path="/post" element={<Post />}>
            <Route path=":postId" element={<PostId />} />
          </Route> 
          <Route path="/todo" element={<Todo />} /> 
          <Route path="/login" element={<Login />} /> 
          <Route path="/register" element={<Register />} /> 
          <Route
            path="*"
            element={
              <main style={{ padding: "1rem" }}>
                <p>404 There`s nothing here!</p>
              </main>
            }
          />
        </Routes>
        {/* 練習區 */}
      </HashRouter>
    </div>
  );
}

export default App;

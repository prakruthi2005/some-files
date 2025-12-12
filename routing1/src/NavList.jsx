import { NavLink } from "react-router-dom";

<NavLink 
to='/about'
style={({isActive})=>({
    color:isActive ? 'red':'blue',
    textDecoration:isActive?'underline':'none',
})}
>About  
</NavLink>
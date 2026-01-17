import './Games.css';

import enebaIcon from '../../assets/eneba_icon.svg';
import SearchIcon from '@mui/icons-material/Search';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';
import AccountCircleOutlinedIcon from '@mui/icons-material/AccountCircleOutlined';


export default function Games() {
  return (
    <div className="games-page">
      
      <div className='navbar'>
        
        <div className="navbar-icon">
          <img src={enebaIcon} alt="Eneba logo" width="150px"/>
        </div>
        <div className="navbar-search-bar">
          <SearchIcon 
            className="search-icon" 
            fontSize='large'
            />
          <input 
            className='transparent-input' 
            type="split fiction" 
            placeholder='Split fiction'
            />
        </div>
        <div className="navbar-settings">
          Settings
        </div>
        <div className="navbar-buttons">
          <button><FavoriteBorderIcon/></button>
          <button><ShoppingCartOutlinedIcon/></button>
          <button><AccountCircleOutlinedIcon/></button>
        </div>

      </div>

      <div className="main">
        <div className="results-found">Kiek zaidimu: </div>
        <div className="games">Games</div>
      </div>
    </div>
  );
}

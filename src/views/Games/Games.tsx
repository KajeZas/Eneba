import './Games.css';

import enebaIcon from '../../assets/eneba_icon.svg';
import splitFiction from '../../assets/Split fiction 2.jpg'
import eaAPP from '../../assets/ea-games.svg'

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
        <div className="games">
            <div className="games-card">
              <div className="games-card-image">
                <img src={splitFiction} alt="Split Fiction Image" />
                <div className="games-card-platform">
                  <img src={eaAPP} alt="EA App" />
                  <h5>EA Apps</h5>
              </div>
              </div>
              
              <div className="games-card-info">
                <div className="games-card-name">
                  <h5>Split Fiction EA App Key (PC) GLOBAL</h5>
                </div>
                <div className="games-card-region">
                  <h5>Global</h5>
                </div>
                <div className="games-card-from">
                  <h5>From €49.99 -18%</h5>
                </div>
                <div className="games-card-price">
                  <h4>€40.93</h4>
                </div>
                <div className="games-card-cashback">
                  <h5>Cashback: €4.50</h5>
                </div>
                <div className="games-card-saved">
                  <FavoriteBorderIcon />
                  <h5>626</h5>
                </div>
              </div>
            </div>
            <div className="games-card"></div>
            <div className="games-card"></div>
            <div className="games-card"></div>
        </div>
      </div>
    </div>
  );
}

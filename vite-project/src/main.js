import '../src/css/styles.css';
import { loadData, loadPage, randomizer, randomMode } from './model/model';

function changeRoute(page)
{
  const pageID = page || window.location.hash.replace("#", "") || "home";

  if(!page)
  {
    document.body.className = pageID;
    loadPage(pageID);
  }
  else
  {
    loadPage(pageID);
  }
}

function initApp() {
  changeRoute(null);
  window.addEventListener("hashchange", () => changeRoute(null));
}


//Route the page to home
// initApp()

//Data
loadData()
randomizer();
randomMode();
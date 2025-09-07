
  const { chromium } = require('playwright');

  class NavigationBar {
    constructor(page) {
      this.page = page;
      this.dashboardLocator = this.page.getByRole('link', { name: 'Dashboard' });
      this.availabilityLocator = this.page.getByRole('link', { name: 'Availability' });
      this.myMenteesLocator = this.page.getByRole('link', { name: 'My Mentees' });
      this.meetingsLocators = this.page.getByRole('link', { name: 'Meetings' });
      this.profileLocator = this.page.getByRole('link', { name: 'Profile' });
      this.logOutElement=this.page.getByRole('link',{name:"Log out"});
    };


    async dashboard() {
      try{
      await this.dashboardLocator.click();
      }
      catch(error){
        throw new Error("Problem with dashboard element");
      }
    };

  async availability() {
    try{
      await this.availabilityLocator.click();
    }
    catch(error){
      throw new Error("Problem with availability element");
    }
  };


    async myMentees() {
      try{
      await this.myMenteesLocator.click();
      }
      catch(error){
        throw new Error("Problem with myMentees element");
       
      }
    };

    async meetings() {
      try{
      await this.meetingsLocators.click();
      }
      catch(error){
        throw new Error("Problem with meetings Element");
      }
    };

    async profile() {
      try{
      await this.profileLocator.hover();
      }
      catch(error){
        throw new Error("Problem with profile element");
      }
    };

    async logOut(){ try{
      await this.logOutElement.click();
      }
      catch(error){
        throw new Error("Problem with logOut element");
      }};

 
  };


  module.exports=NavigationBar;
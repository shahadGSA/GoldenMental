 
      function showTips (Feelings) {
        const tips = {
            Stressed : "Take a deep breath for 5 minutes and drink some water",
            Sad :"Write down what dose makes you feel sad and release it ",
            Calm : "That's graet! i wish that you're feeling calm an a good way",
            Angry : "Step away from the situation and try to journalinf your thoughts",
            Overwhelmed : "Challenge your assumptions by being logical instead of letting irrational thoughts and fears guide you",
            Anxious : "Take a deep breath and speak your worries luodly",
            Drained : "Take a break even if it will last for days and things you love",
            Empty : "Sometimes it could be a good thing but if you feel it in a bad way then analyze your feelings first",
        }; 
        document.getElementById("tips").classList.remove("hidden");
        document.getElementById("Guidance-Text").innerText = tips[Feelings]
      }
      let facebook = document.getElementById("WhatsApp")
        facebook.addEventListener("click", () => {
          window.open("https://WhatsApp.com")
        })
    
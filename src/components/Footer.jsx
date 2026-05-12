import facebookIcon from "../assets/facebook-icon.svg";
import googleIcon from "../assets/google-icon.svg";
import linkedinIcon from "../assets/linkedin-icon.svg";
import twitterIcon from "../assets/twitter-icon.svg";

import { SocialMediaSec, FooterSec } from "../styles/FooterSec";

export default function Footer() {
  return (
    <FooterSec>
      <section>
        <h4>Stay connected</h4>
        <p>Join over 10.500 people who recive bi-weekly web marketing tips</p>
        <div>
          <input type="text" />
          <button>Sing-Up</button>
        </div>
        <SocialMediaSec>
          <img src={facebookIcon} alt="facebook icon" />
          <img src={googleIcon} alt="google icon" />
          <img src={linkedinIcon} alt="linkedin icon" />
          <img src={twitterIcon} alt="twitter icon" />
        </SocialMediaSec>
      </section>
      <section>
        <h4>Commited to Chicago</h4>
        <p>
          Orbit is a proud member of the Chicago community. We strive to educate
          and collaboratte with like-minded business to make a difference
          environmentally and socially. Let's collaborate
        </p>
        <a href="#">More about our BCorp Status</a>
      </section>
      <section>
        <h4>Navigate</h4>
        <ul>
          <li>
            <a href="#">Home</a>
          </li>
          <li>
            <a href="#">Todo list</a>
          </li>
          <li>
            <a href="#">About</a>
          </li>
        </ul>
      </section>
    </FooterSec>
  );
}

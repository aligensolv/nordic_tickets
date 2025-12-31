/* eslint-disable no-unused-vars */
import React from 'react';
import { Link } from 'react-router-dom';
import './IssueConfirmation.css';

function IssueConfirmation() {
  return (
    <div className="issue-confirmation">
      <img src='/bil.png' alt="Your Logo" className="logo" />

      <h2>Utgave sendt!</h2>
      <p>Takk for at du rapporterte problemet. Vi har mottatt din rapport, og hjelp er på vei.</p>
    </div>
  );
}

export default IssueConfirmation;

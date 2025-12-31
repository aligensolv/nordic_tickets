/* eslint-disable no-unused-vars */
import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Container from 'react-bootstrap/Container';
import Card from 'react-bootstrap/Card';
import Button from 'react-bootstrap/Button';
import Spinner from 'react-bootstrap/Spinner';
import './MachineInfo.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCheckCircle, faWarning } from '@fortawesome/free-solid-svg-icons';
import { Image } from 'react-bootstrap';
import { apiUrl } from '../config/constants.ts';

function MachineInfo() {
  const { id } = useParams();
  const [machineData, setMachineData] = useState(null);
  const navigate = useNavigate();

  function navigateToReportPage() {
    navigate(`/machines/${id}/report`);
  }

  useEffect(() => {
    // Fetch machine data based on machineId
    fetch(`${apiUrl}/machines/${id}`)
      .then((response) => response.json())
      .then((data) => {
        setMachineData(data);
      })
      .catch((error) => {
        console.error('Error fetching machine data:', error);
      });
  }, [id]);

  return (
    <Container className="machine-info">

      <img 
        src="/bil.png" 
        alt="Bilsjekk Logo" 
        width='100px'
        height='100px'
      />

      {machineData && (
        <div
          className={`machine-card ${
            machineData.status === 'active' ? 'active' : 'inactive'
          }`}
        >
          {machineData.status === 'active' ? (
            <div className='d-flex flex-column align-items-center'>
              <FontAwesomeIcon
                icon={faCheckCircle}
                style={{
                  color: 'green',
                  fontSize: '40px',
                }}
              />
              <h4 className='mt-3 mb-4' style={{
                textAlign: 'center'
              }}>{machineData.zoneLocation}</h4>
              <h5 className="">{machineData.serial}</h5>
              <Button
                variant="primary"
                className="report-button"
                onClick={navigateToReportPage}
              >
                Send inn klage
              </Button>
            </div>
          ) : (
            <div className='d-flex align-items-center flex-column'>
              <FontAwesomeIcon
                icon={faWarning}
                style={{
                  color: 'red',
                  fontSize: '40px',
                }}
              />
              
              <p className="inactive-message">
              Vi har allerede et registrert klagen for denne P-Autmat, og vi snart der for å fikse den.
              </p>
            </div>
          )}
        </div>
      )}

      {/* {!machineData && (
        <Spinner animation="border" role="status" className="loading-spinner">
        </Spinner>
      )} */}
    </Container>
  );
}

export default MachineInfo;

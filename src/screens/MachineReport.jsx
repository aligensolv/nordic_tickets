/* eslint-disable no-unused-vars */
import React, { useState, useRef, useEffect } from 'react';
import { Container, Card, Button, Modal } from 'react-bootstrap';
import './MachineReport.css';
import { useNavigate, useParams } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCheck, faBackspace } from '@fortawesome/free-solid-svg-icons';
import {faArrowAltCircleUp } from '@fortawesome/free-regular-svg-icons';
import { apiUrl } from '../config/constants.ts';
// import { faCheck } from '@fortawesome/fontawesome-svg-core';

function MachineReport() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [boardNumber, setBoardNumber] = useState('');
  const [issue, setIssue] = useState('');
  const [notes, setNotes] = useState('');
  const [followNumber, setFollowNumber] = useState('');
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [showLetters, setShowLetters] = useState(true); // Track which buttons to display
  const [haveNotes, setHaveNotes] = useState(false); // Track which buttons to display
  const [followUp, setFollowUp] = useState(false); // Track which buttons to display
  const [isBoardNumberInputFocused, setIsBoardNumberInputFocused] = useState(false);

  const [selectedIndex,setSelectedIndex] = useState(null)


  // Define the letters and digits for the custom keyboard
  const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZÅØÆ';
  const digits = '1234567890';

  const boardNumberInputRef = useRef(null);

  const handleLetterClick = (letter) => {
    setBoardNumber((prevBoardNumber) => {
      const newBoardNumber = prevBoardNumber + letter;

      // Log the correct length here
      console.log(newBoardNumber.length);

      // Check the length and add a space if needed
      if (newBoardNumber.length === 2) {
        return newBoardNumber + ' ';
      }

      return newBoardNumber;
    });

    // Toggle the letters after adding a space
    if (boardNumber.length === 1) {
      setShowLetters((prevShowLetters) => !prevShowLetters);
    }
  };

  const handleDeleteClick = () => {
    // Handle the delete button click
    setBoardNumber((prevBoardNumber) => {
      if (prevBoardNumber.length > 0) {
        return prevBoardNumber.slice(0, -1); // Remove the last character
      }
      return prevBoardNumber; // Prevent empty string
    });
  };

  // Function to handle digit button clicks
  const handleDigitClick = (digit) => {
    setBoardNumber((prevBoardNumber) => prevBoardNumber + digit);
  };

  // Function to toggle between letters and digits buttons
  const toggleLettersDigits = () => {
    setShowLetters((prevShowLetters) => !prevShowLetters);
  };

  const toggleHaveNotes = () => {
    setHaveNotes((prevHaveNotes) => !prevHaveNotes);
  };

  const toggleFollowup = () => {
    setFollowUp((prev) => !prev);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const data = {
      boardNumber,
      notes,
      problem: problems[selectedIndex].problem,
      category: problems[selectedIndex].category,
      importanceLevel: problems[selectedIndex].importance,
      publisher: 'client',
      phone: followNumber,
      machine_id: id
    };


    fetch(`${apiUrl}/issues`, {
      
      method: 'POST',
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        'Access-Control-Allow-Origin': '*',
      },
      body: JSON.stringify(data),
    })
      .then((response) => response.json())
      .then((data) => {
        console.log(data);
       
        navigate(`/machines/${id}/success`,{
          replace: true,
        })
      })
      .catch((err) => console.log(err));
  };

  const [machineData, setMachineData] = useState(null);
  const [problems,setProblems] = useState([])

  const handleProblemSelect = (index) =>{
    setSelectedIndex(index)
  }

  const parseProblems = (md) =>{
    console.log(md);
    for(let i = 0;i < md.categories.length; i++){
      for(let j = 0;j < md.categories[i]['problems'].length;j++){
        setProblems(
          prevState => {
            prevState.push({
              'problem': md.categories[i]['problems'][j],
              'category': md.categories[i]['name'],
              'importance': md.categories[i]['importanceLevel'],
            })

            return prevState;
          }
        )
      }
    }

    setMachineData(md)
  }

  useEffect(() => {
    // Fetch machine data based on machineId
    fetch(`${apiUrl}/machines/${id}`)
      .then((response) => response.json())
      .then((data) => {
        parseProblems(data);
        // setTimeout(() => parseProblems(),3000)
      })
      .catch((error) => {
        console.error('Error fetching machine data:', error);
      });

  }, [id]);

  return (
    <Container className="machine-report">
      <Card className="machine-card">
        <Card.Img 
          src='/bil.png'
        />
        <Card.Body>
          <h1 className="machine-title">Skrive Skiltnr</h1>
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <input
                type="text"
                placeholder="Skiltnr"
                id="boardNumber"
                readOnly
                className="form-control"
                value={boardNumber}
                onChange={(e) => setBoardNumber(e.target.value)}
                onFocus={() => setIsBoardNumberInputFocused(true)}
                required
                ref={boardNumberInputRef}
              />
            </div>

            {/* Custom Keyboard */}
            {isBoardNumberInputFocused && (
              <div className="custom-keyboard">
                <div className="keyboard-row">
                  {showLetters
                    ? letters.split('').map((letter, index) => (
                        <Button
                          key={index}
                          className="keyboard-button"
                          style={{
                            flex: '1',
                            margin: '2px',
                            width: 'calc(100% / 7)',
                          }}
                          onClick={() => handleLetterClick(letter)}
                        >
                          {letter}
                        </Button>
                      ))
                    : digits.split('').map((digit, index) => (
                        <Button
                          key={index}
                          className="keyboard-button"
                          style={{
                            flex: '1',
                            margin: '2px',
                            width: 'calc(100% / 7)',
                          }}
                          onClick={() => handleDigitClick(digit)}
                        >
                          {digit}
                        </Button>
                      ))}

                  {showLetters ? (
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      marginTop: '8px',
                    }}>
                      <Button
                      key="switch"
                      className=""
                      style={{
                        flex: '1',
                        width: '100%',
                        marginRight: '8px',
                        backgroundColor: 'grey',
                        border: 'none'
                      }}
                      onClick={toggleLettersDigits}
                    >
                      123
                    </Button>

                    <Button
                  key="delete"
                  className=""
                  style={{
                    flex: '1',
                    width: '100%',
                    backgroundColor: 'red',
                    border: 'none'
                  }}
                  onClick={handleDeleteClick} // Call the delete function
                >
                  <FontAwesomeIcon icon={faBackspace} style={{ color: 'white' }} /> {/* Delete icon */}
                </Button>
                    </div>
                    
                  ) : (
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      marginTop: '4px',
                      border: 'none'
                    }}>
                      <Button
                      key="switch"
                      className=""
                      style={{
                        flex: '1',
                        width: 'calc(100% - 2 * calc(100% / 3) - 10px)',
                        marginRight: '8px',
                        backgroundColor: 'grey',
                        border: 'none'
                      }}
                      onClick={toggleLettersDigits}
                    >
                      ABC
                    </Button>

                    <Button
                  key="delete"
                  className=""
                  style={{
                    flex: '1',
                    width: '100%',
                    backgroundColor: 'red',
                    border: 'none'
                  }}
                  onClick={handleDeleteClick} // Call the delete function
                >
                  <FontAwesomeIcon icon={faBackspace} style={{ color: 'white' }} /> {/* Delete icon */}
                </Button>
                    </div>
                  )}
                </div>

                <div className="d-flex justify-content-end align-items-center">
              <Button
                className='mt-2'
                style={{
                  backgroundColor: 'green',
                }}
                onClick={() => setIsBoardNumberInputFocused(false)}
              >
                              <FontAwesomeIcon icon={faCheck} style={{ color: 'white' }} /> {/* Check icon */}

              </Button>
            </div>
              </div>
            )}

            {machineData && ( 
              <>
                <p>Select Problem</p>

                <div className="">
                  {problems.map((category, index) => (
                    <div key={index} style={{
                      backgroundColor: selectedIndex == index ? 'green' : '#02a0e7',
                      padding: '10px',
                      color: 'white',
                      marginBottom: '10px',
                      cursor: 'pointer'
                    }} onClick={() => handleProblemSelect(index)}>{category.problem}</div>
                  ))}
                </div>
              </>
            )}

<div className="form-controller d-flex align-items-center mt-2">
              <label htmlFor="exampleCheck1" className="me-2">
              Oppfølgingsproblem?
              </label>
              <input
                type="checkbox"
                className="form-check-input"
                id="exampleCheck1"
                checked={followUp}
                onChange={toggleFollowup}
              />
            </div>
            

            {followUp && (
              <input
                className="form-control mt-2"
                type='number'
                placeholder='Skriv inn telefon med kode, f.eks (471234567890)'
                value={followNumber}
                onChange={(e) => setFollowNumber(e.target.value)}
              />
            )}

            <div className="form-controller d-flex align-items-center mt-2">
              <label htmlFor="exampleCheck1" className="me-2">
              Noe annet vil du si ?
              </label>
              <input
                type="checkbox"
                className="form-check-input"
                id="exampleCheck1"
                checked={haveNotes}
                onChange={toggleHaveNotes}
              />
            </div>
            

            {haveNotes && (
              <textarea
                rows="4"
                className="form-control mt-2"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            )}

            <Button type="submit" variant="primary" className="report-button">
            <FontAwesomeIcon icon={faArrowAltCircleUp} style={{ color: 'white' }} /> {/* Check icon */}
            Sende klagen
            </Button>
          </form>
        </Card.Body>
      </Card>

    
    </Container>
  );
}

export default MachineReport;

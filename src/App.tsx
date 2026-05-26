import { useState } from 'react'
import { GenerationProvider } from "./context/GenerationContext";
import { Pokemon } from './classes/Pokemon';
import { Team } from './components/Team/Team'
import { Header } from './components/Header/Header';
import { Footer } from './components/Footer/Footer';
import { UtilWrapper } from './components/UtilWrapper/UtilWrapper'
import './App.css'

function App() {
  const [generation, setGeneration] = useState(6);
  const [yourTeam, setYourTeam] = useState<(Pokemon | undefined)[]>([]);
  const [opponentTeam, setOpponentTeam] = useState<(Pokemon | undefined)[]>([]);

  const updateYourTeam = (index: number, pokemon: Pokemon | undefined) => {
    setYourTeam(prev => {
      const updatedYourTeam = [...prev];
      updatedYourTeam[index] = pokemon;
      return updatedYourTeam;
    });
  }

  const updateOpponentTeam = (index: number, pokemon: Pokemon | undefined) => {
    setOpponentTeam(prev => {
      const updatedOpponentTeam = [...prev];
      updatedOpponentTeam[index] = pokemon;
      return updatedOpponentTeam;
    });
  }

  const handleGenerationChange = (gen: number) => {
    setYourTeam([]);
    setOpponentTeam([]);
    setGeneration(gen);
  }

  // TODO:
  // update the way Pokemon are updated by creating a new instance
  // change it to a type rather than a class ??
  
  return (
    <GenerationProvider generation={generation} setGeneration={handleGenerationChange}>
        <Header generation={generation} setGeneration={handleGenerationChange}/>

        {/* keying it forces a re-render whenever a user changes the generation*/}
        <main key={generation}>
            <div className="team-section">
              <h2>Your Team:</h2>
              <Team onUpdate={updateYourTeam}/>
            </div>

            <UtilWrapper yourTeam={yourTeam} opponentTeam={opponentTeam}/>

            <div className="team-section">
              <h2>Opponent Team:</h2>
              <Team onUpdate={updateOpponentTeam}/>
            </div>
        </main>

      <Footer />
    </GenerationProvider>
  )
}

export default App

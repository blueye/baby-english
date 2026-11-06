import { BandPicture } from './animalBandArt'
import './animalBand.css'

export function ElephantScene() { return <BandPicture focus="elephant" animated /> }
export function GrayScene() { return <BandPicture focus="gray" animated /> }
export function OctopusScene() { return <BandPicture focus="octopus" animated /> }
export function TogetherScene() { return <BandPicture animated /> }

import { getMotivationalMessage } from '../utils/dateHelpers'

export default function Motivation({ totalDays }) {
  return (
    <div className="motivation">
      {getMotivationalMessage(totalDays)}
    </div>
  )
}

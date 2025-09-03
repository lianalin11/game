import { Field } from './Components/field/field';
import { Information } from './Components/information/information';
import { PLAYER, STATUS } from './constants';
import styles from './game.module.css';
import PropTypes from 'prop-types';

export const GameLayout = ({
	status,
	currentPlayer,
	field,
	handleCellClick,
	handleRestart,
}) => (
	<div className={styles.game}>
		<Information status={status} currentPlayer={currentPlayer} />
		<Field field={field} handleCellClick={handleCellClick} />

		<button className={styles.restartButton} onClick={handleRestart}>
			Начать заново
		</button>
	</div>
);

GameLayout.protoTypes = {
	status: PropTypes.oneOf([STATUS.DRAW, STATUS.TURN, STATUS.WIN]),
	currentPlayer: PropTypes.oneOf([PLAYER.CROSS, PLAYER.NOUGH, PLAYER.NOBODY]),
	field: PropTypes.arrayOf(
		PropTypes.oneOf([PLAYER.CROSS, PLAYER.NOUGH, PLAYER.NOBODY]),
	),
	handleCellClick: PropTypes.func,
	handleRestart: PropTypes.func,
};

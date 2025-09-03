import { FieldLayout } from './field-layout';
import PropTypes from 'prop-types';
import { PLAYER } from '../../constants';

export const Field = ({ field, handleCellClick }) => {
	return <FieldLayout field={field} handleCellClick={handleCellClick} />;
};

Field.protoType = {
	field: PropTypes.arrayOf(
		PropTypes.oneOf([PLAYER.CROSS, PLAYER.NOUGH, PLAYER.NOBODY]),
	),
	handleCellClick: PropTypes.func,
};

import mongoose, { connect } from 'mongoose';
import Logger from 'bunyan';
import { config } from './config';
const log: Logger = config.createLogger('setupDatabase');

export default () => {
  const connect = () => {
    mongoose
      .connect(`${config.DATABASE_URL}`)
      .then(() => {
        log.info('successfully connected to Database');
      })
      .catch((error) => {
        log.error(`error connecting to Database: ${error}`);
        return process.exit(1);
      });
  };
  connect();

  mongoose.connection.on('disconnect', () => {
    setTimeout(connect, 5000); // Wait 5 seconds
  });
};

import { Button } from '../../Button';
import { Card, CardBody, CardFooter, CardHeader, CardTitle } from '../src/Card';

export const CardTextOnly = () => (
  <div className="max-w-sm">
    <Card>
      <CardHeader>
        <CardTitle>TypeScript support</CardTitle>
      </CardHeader>
      <CardBody>
        <p>
          Every component ships with complete type definitions, so you get autocomplete and type
          checking in your editor.
        </p>
      </CardBody>
      <CardFooter>
        <Button variant="primary">View types</Button>
      </CardFooter>
    </Card>
  </div>
);

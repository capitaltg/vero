import { Button } from '../../Button';
import { Image } from '../../Image';
import { Card, CardBody, CardFooter, CardHeader, CardMedia, CardTitle } from '../src/Card';
import { CardGroup } from '../src/CardGroup';
import { images } from './images';

export const CardGroupDefault = () => (
  <CardGroup>
    <Card>
      <CardHeader>
        <CardTitle>Form components</CardTitle>
      </CardHeader>
      <CardMedia>
        <Image alt="" src={images.forms} />
      </CardMedia>
      <CardBody>
        <p>
          Inputs, selects, checkboxes, radios and more, with validation and accessibility built in.
        </p>
      </CardBody>
      <CardFooter>
        <Button variant="primary">Explore forms</Button>
      </CardFooter>
    </Card>
    <Card>
      <CardHeader>
        <CardTitle>Navigation</CardTitle>
      </CardHeader>
      <CardMedia>
        <Image alt="" src={images.navigation} />
      </CardMedia>
      <CardBody>
        <p>Breadcrumbs, tabs and step indicators for clear, predictable navigation.</p>
      </CardBody>
      <CardFooter>
        <Button variant="primary">View examples</Button>
      </CardFooter>
    </Card>
    <Card>
      <CardHeader>
        <CardTitle>Data display</CardTitle>
      </CardHeader>
      <CardMedia>
        <Image alt="" src={images.data} />
      </CardMedia>
      <CardBody>
        <p>Tables, badges and cards for presenting information clearly.</p>
      </CardBody>
      <CardFooter>
        <Button variant="primary">See components</Button>
      </CardFooter>
    </Card>
  </CardGroup>
);

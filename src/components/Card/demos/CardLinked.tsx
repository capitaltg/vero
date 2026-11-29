import { Button } from '../../Button';
import { Image } from '../../Image';
import {
  Card,
  CardBody,
  CardFooter,
  CardHeader,
  CardLink,
  CardMedia,
  CardTitle,
} from '../src/Card';
import { CardGroup } from '../src/CardGroup';
import { images } from './images';

export const CardLinked = () => (
  <CardGroup>
    <Card>
      <CardHeader>
        <CardTitle>
          <CardLink href="#design">Design system principles</CardLink>
        </CardTitle>
      </CardHeader>
      <CardMedia>
        <Image alt="" src={images.design} />
      </CardMedia>
      <CardBody>
        <p>Typography, color, spacing and the patterns that tie them together.</p>
      </CardBody>
    </Card>
    <Card>
      <CardHeader>
        <CardTitle>
          <CardLink href="#forms">Building accessible forms</CardLink>
        </CardTitle>
        <p className="mt-1 text-sm text-muted-foreground">Tutorial · 15 min read</p>
      </CardHeader>
      <CardMedia>
        <Image alt="" src={images.forms} />
      </CardMedia>
      <CardBody>
        <p>Validation, error messages and labelling that work with assistive technology.</p>
      </CardBody>
      <CardFooter>
        <Button size="sm">Save for later</Button>
      </CardFooter>
    </Card>
    <Card>
      <CardHeader>
        <CardTitle>
          <CardLink href="#types">TypeScript support</CardLink>
        </CardTitle>
      </CardHeader>
      <CardBody>
        <p>Every component ships with complete type definitions and inline documentation.</p>
      </CardBody>
    </Card>
  </CardGroup>
);

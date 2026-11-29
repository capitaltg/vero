import { Image } from '../../Image';
import { Card, CardBody, CardHeader, CardMedia, CardTitle } from '../src/Card';
import { CardGroup } from '../src/CardGroup';
import { images } from './images';

export const CardMediaVariants = () => (
  <CardGroup columns={4}>
    <Card>
      <CardHeader>
        <CardTitle>Default</CardTitle>
      </CardHeader>
      <CardMedia>
        <Image alt="" src={images.forms} />
      </CardMedia>
      <CardBody>
        <p>The media fills the card's width inside the border.</p>
      </CardBody>
    </Card>
    <Card>
      <CardHeader>
        <CardTitle>Inset</CardTitle>
      </CardHeader>
      <CardMedia variant="inset">
        <Image alt="" src={images.navigation} />
      </CardMedia>
      <CardBody>
        <p>The media sits inside the card's padding.</p>
      </CardBody>
    </Card>
    <Card>
      <CardHeader>
        <CardTitle>Exdent</CardTitle>
      </CardHeader>
      <CardMedia variant="exdent">
        <Image alt="" src={images.data} />
      </CardMedia>
      <CardBody>
        <p>The media runs over the border to the card's edge.</p>
      </CardBody>
    </Card>
    <Card headerFirst>
      <CardHeader>
        <CardTitle>Header first</CardTitle>
      </CardHeader>
      <CardMedia>
        <Image alt="" src={images.design} />
      </CardMedia>
      <CardBody>
        <p>The header shows above the media.</p>
      </CardBody>
    </Card>
  </CardGroup>
);

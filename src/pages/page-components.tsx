import Text from "../components/text";
import TrashIcon from "../assets/icons/Trash-Regular.svg?react";
import PencilIcon from "../assets/icons/PencilSimple-Regular.svg?react";
import PlusIcon from "../assets/icons/Plus-Regular.svg?react";
import CheckIcon from "../assets/icons/Check-Regular.svg?react";
import SpinnerIcon from "../assets/icons/spiner.svg?react";
import XIcon from "../assets/icons/X-Regular.svg?react";
import Icon from "../components/icon";
import Badge from "../components/badge";
import Button from "../components/button";
import ButtonIcon from "../components/button-icon";
import InputText from "../components/input-text";
import InputCheckbox from "../components/inpu-checkbox";
import Card from "../components/card";
import Container from "../components/container";
import Skeleton from "../components/skeleton";

export default function PageComponents(){
    return (
    <Container>
      <div className="grid gap-10">
        <Text variant="body-sm-bold">Ola mundo!</Text>
        <div className="flex gap-1">
          <Icon svg={TrashIcon} className="fill-green-base" />
          <Icon svg={CheckIcon} />
          <Icon svg={PlusIcon} />
          <Icon svg={PencilIcon} />
          <Icon svg={SpinnerIcon} animate />
          <Icon svg={XIcon} />
        </div>
        <div className="flex gap-1">
          <Badge variant="secondary">5</Badge>
          <Badge variant="primary">2 de 5</Badge>
          <Badge loading>5</Badge>
        </div>
        <div>
          <Button icon={PlusIcon}>Nova tarefa</Button>
        </div>
        <div className="flex gap-1">
          <ButtonIcon icon={PlusIcon} />
          <ButtonIcon icon={CheckIcon} variant="secondary" />
          <ButtonIcon icon={XIcon} variant="tertiary" />
          <ButtonIcon icon={TrashIcon} />
          <ButtonIcon icon={TrashIcon}  loading/>
        </div>
        <div>
          <InputText />
        </div>
        <div>
          <InputCheckbox />
          <InputCheckbox loading/>
        </div>
        <div>
          <Card size="md">Ola mundo</Card>
        </div>
        <div className="space-y-2">
<Skeleton className="h-6"/>
<Skeleton className="h-6"/>
<Skeleton className="h-6 w-96"/>
        </div>
      </div>
    </Container>
  );
}
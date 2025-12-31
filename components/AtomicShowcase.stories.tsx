import type { Meta, StoryObj } from '@storybook/react';
import Button from './atoms/button/button';
import Input from './atoms/input/input';
import Icon from './atoms/icon/icon';
import Text from './atoms/text/text';
import FormField from './molecules/form-field/form-field';
import SearchBar from './molecules/search-bar/search-bar';
import Card from './molecules/card/card';

const AtomicShowcase = () => {
  return (
    <div className="p-8 space-y-12 bg-gray-50">
      {/* Atoms Section */}
      <section>
        <Text variant="h2" className="mb-6 text-blue-600">🔹 Atoms Showcase</Text>
        
        <div className="bg-white p-6 rounded-lg shadow space-y-4">
          <div>
            <Text variant="h3" className="mb-3">Buttons</Text>
            <div className="flex gap-2 flex-wrap">
              <Button text="Primary" color="primary" />
              <Button text="Secondary" color="secondary" />
              <Button text="Success" color="success" />
              <Button text="Danger" color="danger" />
              <Button text="Warning" color="warning" />
            </div>
          </div>

          <div>
            <Text variant="h3" className="mb-3">Icons</Text>
            <div className="flex gap-4">
              <Icon name="home" />
              <Icon name="search" />
              <Icon name="user" />
              <Icon name="mail" />
              <Icon name="lock" />
              <Icon name="menu" />
            </div>
          </div>

          <div>
            <Text variant="h3" className="mb-3">Typography</Text>
            <div className="space-y-2">
              <Text variant="h1">Heading 1</Text>
              <Text variant="h2">Heading 2</Text>
              <Text variant="h3">Heading 3</Text>
              <Text variant="body">Body text</Text>
              <Text variant="small">Small text</Text>
            </div>
          </div>
        </div>
      </section>

      {/* Molecules Section */}
      <section>
        <Text variant="h2" className="mb-6 text-green-600">🔸 Molecules Showcase</Text>
        
        <div className="bg-white p-6 rounded-lg shadow space-y-6">
          <div>
            <Text variant="h3" className="mb-3">Form Fields</Text>
            <div className="max-w-md space-y-4">
              <FormField
                id="demo-email"
                label="Email"
                type="email"
                placeholder="your@email.com"
              />
              <FormField
                id="demo-password"
                label="Password"
                type="password"
                placeholder="••••••••"
              />
            </div>
          </div>

          <div>
            <Text variant="h3" className="mb-3">Search Bar</Text>
            <div className="max-w-md">
              <SearchBar placeholder="Search anything..." />
            </div>
          </div>

          <div>
            <Text variant="h3" className="mb-3">Cards</Text>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card
                icon="home"
                title="Feature One"
                description="Description of the first feature"
              />
              <Card
                icon="search"
                title="Feature Two"
                description="Description of the second feature"
              />
              <Card
                icon="user"
                title="Feature Three"
                description="Description of the third feature"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Composition Example */}
      <section>
        <Text variant="h2" className="mb-6 text-purple-600">🔶 Composition Example</Text>
        
        <div className="bg-white p-6 rounded-lg shadow">
          <Text variant="body" className="mb-4">
            This example shows how Atoms combine to form Molecules, creating a complete component hierarchy:
          </Text>
          
          <div className="bg-blue-50 p-4 rounded border-2 border-blue-200">
            <Text variant="small" className="text-blue-700 mb-2">
              FormField = Label + Input (Atoms)
            </Text>
            <FormField
              id="composition-demo"
              label="Example Field"
              placeholder="This combines atoms into a molecule"
            />
          </div>
        </div>
      </section>
    </div>
  );
};

const meta = {
  title: 'Showcase/Atomic Design Demo',
  parameters: {
    layout: 'fullscreen',
  },
} satisfies Meta;

export default meta;

export const CompleteShowcase: StoryObj = {
  render: () => <AtomicShowcase />,
};

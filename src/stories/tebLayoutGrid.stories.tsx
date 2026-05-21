import React from 'react';
import { type ComponentMeta, type ComponentStory } from '@storybook/react';
import { TebLayoutGrid } from '../components';
import { TebLayoutGridProps } from '../utils/props';

export default {
  title: 'Components/TebLayoutGrid',
  component: TebLayoutGrid,
  argTypes: {},
} as ComponentMeta<typeof TebLayoutGrid>;

export const BasicTebLayoutGrid: ComponentStory<typeof TebLayoutGrid> = (
  args: TebLayoutGridProps,
) => {
  return (
    <div>
      <TebLayoutGrid
        columns={24}
        size={24}
        container
        spacing={{
          ////xs: '8px',
          sm: '12px',
          md: '16px',
          lg: '20px',
          ////xl: '24px',
          //xxl: '28px',
        }}
        style={{
          border: '2px solid #333',
          padding: '20px',
        }}>
        <TebLayoutGrid
          columns={24}
          ////xs={24}
          sm={12}
          md={8}
          lg={6}
          ////xl={4}
          ////xxl={3}
          child
          style={{
            border: '1px solid #007bff',
            padding: '20px',
            backgroundColor: '#e3f2fd',
            textAlign: 'center',
          }}>
          <h3>Item 1</h3>
          <p>sm: 12, md: 8, lg: 6</p>
        </TebLayoutGrid>

        <TebLayoutGrid
          columns={24}
          //xs={24}
          sm={24}
          md={12}
          lg={4}
          //xl={2}
          //xxl={1}
          child
          style={{
            border: '1px solid #28a745',
            padding: '20px',
            backgroundColor: '#e8f5e8',
            textAlign: 'center',
          }}>
          <h3>Item 2</h3>
          <p>sm: 24, md: 12, lg: 4</p>
        </TebLayoutGrid>

        <TebLayoutGrid
          columns={24}
          //xs={24}
          sm={24}
          md={8}
          lg={6}
          //xl={4}
          //xxl={3}
          child
          style={{
            border: '1px solid #dc3545',
            padding: '20px',
            backgroundColor: '#f8e8e8',
            textAlign: 'center',
          }}>
          <h3>Item 3</h3>
          <p>sm: 24, md: 8, lg: 6</p>
        </TebLayoutGrid>

        <TebLayoutGrid
          columns={24}
          //xs={12}
          sm={8}
          md={6}
          lg={8}
          //xl={12}
          //xxl={16}
          child
          style={{
            border: '1px solid #ffc107',
            padding: '20px',
            backgroundColor: '#fff8e1',
            textAlign: 'center',
          }}>
          <h3>Item 4</h3>
          <p>sm: 8, md: 6, lg: 8</p>
        </TebLayoutGrid>

        <TebLayoutGrid
          columns={24}
          //xs={24}
          sm={24}
          md={16}
          lg={8}
          //xl={3}
          //xxl={1}
          child
          style={{
            border: '1px solid #9c27b0',
            padding: '20px',
            backgroundColor: '#f3e5f5',
            textAlign: 'center',
          }}>
          <h3>Item 5</h3>
          <p>sm: 24, md: 16, lg: 8</p>
        </TebLayoutGrid>

        <TebLayoutGrid
          columns={24}
          //xs={12}
          sm={12}
          md={8}
          lg={8}
          //xl={6}
          //xxl={6}
          child
          style={{
            border: '1px solid #ff5722',
            padding: '20px',
            backgroundColor: '#fbe9e7',
            textAlign: 'center',
          }}>
          <div style={{ fontFamily: 'Rubik', height: '100%' }}>
            <h3>Item 6</h3>
            <p>sm: 12, md: 8, lg: 8</p>
          </div>
        </TebLayoutGrid>

        <TebLayoutGrid
          columns={24}
          //xs={6}
          sm={4}
          md={3}
          lg={2}
          //xl={2}
          //xxl={2}
          child
          style={{
            border: '1px solid #607d8b',
            padding: '20px',
            backgroundColor: '#eceff1',
            textAlign: 'center',
          }}>
          <h3>Item 8</h3>
          <p>sm: 4, md: 3, lg: 2</p>
        </TebLayoutGrid>

        <TebLayoutGrid
          columns={24}
          //xs={24}
          sm={24}
          md={24}
          lg={18}
          //xl={16}
          //xxl={14}
          child
          style={{
            border: '1px solid #795548',
            padding: '20px',
            backgroundColor: '#efebe9',
            textAlign: 'center',
          }}>
          <h3>Item 7</h3>
          <p>sm: 24, md: 24, lg: 18</p>
        </TebLayoutGrid>
      </TebLayoutGrid>
    </div>
  );
};

BasicTebLayoutGrid.args = {
  //xs: 12,
  sm: 8,
  md: 4,
  lg: 3,
  //xl: 2,
};

BasicTebLayoutGrid.parameters = {
  controls: { include: Object.keys(BasicTebLayoutGrid.args) },
};

export const BasicTebLayoutGridWithGap: ComponentStory<typeof TebLayoutGrid> = (
  args: TebLayoutGridProps,
) => {
  return (
    <>
      <h2 style={{ fontFamily: 'Rubik', marginTop: '40px' }}>
        Example with Separate Horizontal/Vertical Gaps(Hint resize to see
        vertical spacing)
      </h2>
      <TebLayoutGrid
        columns={12}
        container
        spacing="32px"
        rowSpacing={{
          //xs: '8px',
          sm: '16px',
          md: '24px',
          lg: '32px',
          //xl: '32px',
          xxl: '32px',
        }}
        columnSpacing={{
          //xs: '12px',
          sm: '20px',
          md: '32px',
          lg: '32px',
          //xl: '32px',
          xxl: '32px',
        }}
        style={{
          border: '2px solid #666',
          padding: '20px',
          marginTop: '20px',
        }}>
        <TebLayoutGrid
          columns={12}
          //xs={12}
          sm={6}
          md={4}
          lg={12}
          //xl={12}
          //xxl={12}
          child
          style={{
            border: '1px solid #007bff',
            padding: '20px',
            backgroundColor: '#e3f2fd',
            textAlign: 'center',
          }}>
          <h4>Separate Gaps</h4>
          <p>Different horizontal and vertical spacing</p>
        </TebLayoutGrid>

        <TebLayoutGrid
          columns={12}
          //xs={12}
          sm={6}
          md={4}
          lg={12}
          //xl={12}
          //xxl={12}
          child
          style={{
            border: '1px solid #28a745',
            padding: '20px',
            backgroundColor: '#e8f5e8',
            textAlign: 'center',
          }}>
          <h4>Horizontal Gap</h4>
          <p>Controls spacing between columns</p>
        </TebLayoutGrid>

        <TebLayoutGrid
          columns={12}
          //xs={12}
          sm={6}
          md={4}
          lg={12}
          //xl={12}
          //xxl={12}
          child
          style={{
            border: '1px solid #dc3545',
            padding: '20px',
            backgroundColor: '#f8e8e8',
            textAlign: 'center',
          }}>
          <h4>Vertical Gap</h4>
          <p>Controls spacing between rows</p>
        </TebLayoutGrid>
      </TebLayoutGrid>
    </>
  );
};

BasicTebLayoutGridWithGap.args = {
  //xs: 12,
  sm: 8,
  md: 4,
  lg: 3,
  //xl: 2,
};

BasicTebLayoutGridWithGap.parameters = {
  controls: { include: Object.keys(BasicTebLayoutGrid.args) },
};

export const BasicTebLayoutGridWithOrder: ComponentStory<
  typeof TebLayoutGrid
> = (args: TebLayoutGridProps) => {
  return (
    <>
      <h2 style={{ fontFamily: 'Rubik', marginTop: '40px' }}>
        Example with Order Prop
      </h2>
      <TebLayoutGrid
        columns={12}
        container
        spacing="16px"
        style={{
          border: '2px solid #9c27b0',
          padding: '20px',
          marginTop: '20px',
        }}>
        <TebLayoutGrid
          columns={12}
          //xs={6}
          sm={4}
          md={3}
          order={3}
          child
          style={{
            border: '1px solid #ff9800',
            padding: '20px',
            backgroundColor: '#fff3e0',
            textAlign: 'center',
          }}>
          <h4>Item A</h4>
          <p>order: 3 (appears last)</p>
          <small>This should appear last due to highest order value</small>
        </TebLayoutGrid>

        <TebLayoutGrid
          columns={12}
          //xs={6}
          sm={4}
          md={3}
          order={1}
          child
          style={{
            border: '1px solid #4caf50',
            padding: '20px',
            backgroundColor: '#e8f5e8',
            textAlign: 'center',
          }}>
          <h4>Item B</h4>
          <p>order: 1 (appears second)</p>
          <small>This should appear second due to order: 1</small>
        </TebLayoutGrid>

        <TebLayoutGrid
          columns={12}
          //xs={6}
          sm={4}
          md={3}
          order={-1}
          child
          style={{
            border: '1px solid #2196f3',
            padding: '20px',
            backgroundColor: '#e3f2fd',
            textAlign: 'center',
          }}>
          <h4>Item C</h4>
          <p>order: -1 (appears first)</p>
          <small>This should appear first due to lowest order value</small>
        </TebLayoutGrid>

        <TebLayoutGrid
          columns={12}
          //xs={6}
          sm={4}
          md={3}
          child
          style={{
            border: '1px solid #9c27b0',
            padding: '20px',
            backgroundColor: '#f3e5f5',
            textAlign: 'center',
          }}>
          <h4>Item D</h4>
          <p>order: 0 (default order)</p>
          <small>This should appear in normal position (order: 0)</small>
        </TebLayoutGrid>
      </TebLayoutGrid>
    </>
  );
};

BasicTebLayoutGridWithOrder.args = {
  //xs: 12,
  sm: 8,
  md: 4,
  lg: 3,
  //xl: 2,
};

BasicTebLayoutGridWithOrder.parameters = {
  controls: { include: Object.keys(BasicTebLayoutGrid.args) },
};

export const BasicTebLayoutGridWithStretchHeight: ComponentStory<
  typeof TebLayoutGrid
> = (args: TebLayoutGridProps) => {
  return (
    <>
      <h3 style={{ fontFamily: 'Rubik', marginTop: '20px' }}>
        Default: align-items="stretch" (items stretch to same height)
      </h3>
      <TebLayoutGrid
        columns={12}
        container
        spacing="16px"
        style={{
          border: '2px solid #e91e63',
          padding: '20px',
          marginTop: '10px',
        }}>
        <TebLayoutGrid
          //xs={6}
          sm={4}
          md={3}
          lg={4}
          //xl={3}
          //xxl={4}
          child
          style={{
            border: '1px solid #e91e63',
            padding: '20px',
            backgroundColor: '#fce4ec',
            textAlign: 'center',
          }}>
          <h4>Short Content</h4>
          <p>This item has minimal content.</p>
        </TebLayoutGrid>

        <TebLayoutGrid
          //xs={6}
          sm={4}
          md={3}
          lg={4}
          //xl={3}
          //xxl={4}
          child
          style={{
            border: '1px solid #e91e63',
            padding: '20px',
            backgroundColor: '#fce4ec',
            textAlign: 'center',
          }}>
          <h4>Longer Content</h4>
          <p>
            This item has much more content to demonstrate height differences.
          </p>
          <p>
            It includes multiple paragraphs and more text to make it taller.
          </p>
          <p>
            This should make the item significantly taller than the first one.
          </p>
        </TebLayoutGrid>

        <TebLayoutGrid
          //xs={6}
          sm={4}
          md={3}
          lg={4}
          //xl={3}
          //xxl={4}
          child
          style={{
            border: '1px solid #e91e63',
            padding: '20px',
            backgroundColor: '#fce4ec',
            textAlign: 'center',
          }}>
          <h4>Medium Content</h4>
          <p>This item has moderate content length.</p>
          <p>It's somewhere in between the other two.</p>
        </TebLayoutGrid>
      </TebLayoutGrid>
    </>
  );
};

BasicTebLayoutGridWithStretchHeight.args = {
  //xs: 12,
  sm: 8,
  md: 4,
  lg: 3,
  //xl: 2,
};

BasicTebLayoutGridWithStretchHeight.parameters = {
  controls: { include: Object.keys(BasicTebLayoutGrid.args) },
};

export const BasicTebLayoutGridWithAlignItems: ComponentStory<
  typeof TebLayoutGrid
> = (args: TebLayoutGridProps) => {
  return (
    <>
      <h3 style={{ fontFamily: 'Rubik', marginTop: '30px' }}>
        Custom: align-items="start" (items maintain their own height)
      </h3>
      <TebLayoutGrid
        columns={12}
        container
        spacing="16px"
        alignment="start"
        style={{
          border: '2px solid #009688',
          padding: '20px',
          marginTop: '10px',
        }}>
        <TebLayoutGrid
          //xs={6}
          sm={4}
          md={4}
          lg={4}
          //xl={4}
          //xxl={4}
          child
          style={{
            border: '1px solid #009688',
            padding: '20px',
            backgroundColor: '#e0f2f1',
            textAlign: 'center',
          }}>
          <h4>Short Content</h4>
          <p>This item has minimal content.</p>
        </TebLayoutGrid>

        <TebLayoutGrid
          //xs={6}
          sm={4}
          md={4}
          lg={4}
          //xl={4}
          //xxl={4}
          child
          style={{
            border: '1px solid #009688',
            padding: '20px',
            backgroundColor: '#e0f2f1',
            textAlign: 'center',
          }}>
          <h4>Longer Content</h4>
          <p>
            This item has much more content to demonstrate height differences.
          </p>
          <p>
            It includes multiple paragraphs and more text to make it taller.
          </p>
          <p>
            This should make the item significantly taller than the first one.
          </p>
          <small>Notice how each item now maintains its own height!</small>
        </TebLayoutGrid>

        <TebLayoutGrid
          //xs={6}
          sm={4}
          md={4}
          lg={4}
          //xl={4}
          //xxl={4}
          child
          style={{
            border: '1px solid #009688',
            padding: '20px',
            backgroundColor: '#e0f2f1',
            textAlign: 'center',
          }}>
          <h4>Medium Content</h4>
          <p>This item has moderate content length.</p>
          <p>It's somewhere in between the other two.</p>
        </TebLayoutGrid>
      </TebLayoutGrid>
    </>
  );
};

BasicTebLayoutGridWithAlignItems.args = {
  //xs: 12,
  sm: 8,
  md: 4,
  lg: 3,
  //xl: 2,
};

BasicTebLayoutGridWithAlignItems.parameters = {
  controls: { include: Object.keys(BasicTebLayoutGrid.args) },
};

export const BasicTebLayoutGridWithSpan: ComponentStory<
  typeof TebLayoutGrid
> = (args: TebLayoutGridProps) => {
  return (
    <>
      <h3 style={{ fontFamily: 'Rubik', marginTop: '30px' }}>
        Span prop example
      </h3>
      <TebLayoutGrid
        columns={12}
        container
        spacing="16px"
        alignment="start"
        style={{
          border: '2px solid #009688',
          padding: '20px',
          marginTop: '10px',
        }}>
        <TebLayoutGrid
          child
          span={4}
          style={{
            border: '1px solid #009688',
            padding: '20px',
            backgroundColor: '#e0f2f1',
            textAlign: 'center',
          }}>
          <h4>Left SideBar 4/12 columns</h4>
        </TebLayoutGrid>

        <TebLayoutGrid
          child
          span={8}
          style={{
            border: '1px solid #009688',
            padding: '20px',
            backgroundColor: '#e0f2f1',
            textAlign: 'center',
          }}>
          <h4>Main Content 8/12 columns</h4>
        </TebLayoutGrid>
      </TebLayoutGrid>
    </>
  );
};

BasicTebLayoutGridWithSpan.args = {};

BasicTebLayoutGridWithSpan.parameters = {
  controls: { include: Object.keys(BasicTebLayoutGrid.args) },
};

export const BasicNestedTebLayoutGrid: ComponentStory<typeof TebLayoutGrid> = (
  args: TebLayoutGridProps,
) => {
  return (
    <>
      <h3 style={{ fontFamily: 'Rubik', marginTop: '30px' }}>
        Span prop example
      </h3>
      <TebLayoutGrid
        columns={24}
        container
        spacing="16px"
        style={{
          border: '2px solid #009688',
          padding: '20px',
          marginTop: '10px',
        }}>
        <TebLayoutGrid
          child
          //xs={6}
          sm={6}
          md={6}
          lg={6}
          //xl={6}
          //xxl={6}
          style={{
            border: '1px solid #e91e63',
            padding: '20px',
            backgroundColor: '#e91e63',
            textAlign: 'center',
          }}>
          <h4>Child Grid</h4>
        </TebLayoutGrid>

        <TebLayoutGrid
          container
          columns={18}
          child
          //xs={18}
          sm={18}
          md={18}
          lg={18}
          //xl={18}
          //xxl={18}
          style={{
            border: '1px solid #9c27b0',
            padding: '20px',
            backgroundColor: '#e0f2f1',
            textAlign: 'center',
          }}>
          <TebLayoutGrid child sm={3} md={6} lg={12}>
            <div
              style={{
                border: '1px solid #e91e63',
                padding: '20px',
                backgroundColor: 'rgb(227, 242, 253)',
              }}>
              First Grandchild
            </div>
          </TebLayoutGrid>
          <TebLayoutGrid
            child
            //xs={15}
            sm={15}
            md={12}
            lg={6}
            //xl={12}
            //xxl={15}
          >
            <div
              style={{
                border: '1px solid #e91e63',
                padding: '20px',
                backgroundColor: '#e91e63',
              }}>
              Second Grandchild
            </div>
          </TebLayoutGrid>
        </TebLayoutGrid>
      </TebLayoutGrid>
    </>
  );
};

BasicNestedTebLayoutGrid.args = {};

BasicNestedTebLayoutGrid.parameters = {
  controls: { include: Object.keys(BasicTebLayoutGrid.args) },
}; 


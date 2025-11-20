describe('Bug Tracker E2E Tests', () => {
  beforeEach(() => {
    cy.visit('http://localhost:3000');
  });

  it('should load the application', () => {
    cy.contains('MERN Bug Tracker');
    cy.contains('Track and manage software bugs effectively');
  });

  it('should display empty state when no bugs', () => {
    cy.intercept('GET', '/api/bugs', {
      statusCode: 200,
      body: {
        success: true,
        data: [],
        count: 0
      }
    });

    cy.contains('No bugs reported yet');
  });

  it('should create a new bug', () => {
    const bugTitle = 'E2E Test Bug - ' + Date.now();
    
    cy.intercept('GET', '/api/bugs', {
      statusCode: 200,
      body: {
        success: true,
        data: [],
        count: 0
      }
    }).as('getBugs');

    cy.intercept('POST', '/api/bugs', {
      statusCode: 201,
      body: {
        success: true,
        data: {
          _id: 'e2e-test-id',
          title: bugTitle,
          description: 'E2E test description',
          status: 'open',
          priority: 'medium',
          reporter: 'E2E Tester',
          createdAt: new Date().toISOString()
        },
        message: 'Bug created successfully'
      }
    }).as('createBug');

    // Fill out the form
    cy.get('input[id="title"]').type(bugTitle);
    cy.get('textarea[id="description"]').type('This is a bug found during E2E testing');
    cy.get('input[id="reporter"]').type('Cypress Test Runner');
    
    // Submit the form
    cy.contains('Submit Bug').click();

    // Verify the bug was created
    cy.wait('@createBug').its('request.body').should('include', {
      title: bugTitle
    });

    cy.contains('Bug created successfully');
  });

  it('should display validation errors', () => {
    // Try to submit empty form
    cy.contains('Submit Bug').click();

    cy.contains('Title is required');
    cy.contains('Description is required');
  });

  it('should update a bug', () => {
    const testBug = {
      _id: 'test-bug-id',
      title: 'Test Bug to Update',
      description: 'Original description',
      status: 'open',
      priority: 'medium',
      reporter: 'Test User',
      createdAt: new Date().toISOString()
    };

    cy.intercept('GET', '/api/bugs', {
      statusCode: 200,
      body: {
        success: true,
        data: [testBug],
        count: 1
      }
    }).as('getBugs');

    cy.intercept('PUT', '/api/bugs/test-bug-id', {
      statusCode: 200,
      body: {
        success: true,
        data: {
          ...testBug,
          status: 'in-progress',
          assignee: 'Developer'
        },
        message: 'Bug updated successfully'
      }
    }).as('updateBug');

    // Click edit button
    cy.contains('Edit').click();

    // Update the form
    cy.get('select[id="status"]').select('in-progress');
    cy.get('input[id="assignee"]').type('Developer');

    // Submit the update
    cy.contains('Submit Bug').click();

    cy.wait('@updateBug');
    cy.contains('Bug updated successfully');
  });

  it('should delete a bug', () => {
    const testBug = {
      _id: 'test-bug-id',
      title: 'Test Bug to Delete',
      description: 'This bug will be deleted',
      status: 'open',
      priority: 'low',
      reporter: 'Test User',
      createdAt: new Date().toISOString()
    };

    cy.intercept('GET', '/api/bugs', {
      statusCode: 200,
      body: {
        success: true,
        data: [testBug],
        count: 1
      }
    }).as('getBugs');

    cy.intercept('DELETE', '/api/bugs/test-bug-id', {
      statusCode: 200,
      body: {
        success: true,
        message: 'Bug deleted successfully'
      }
    }).as('deleteBug');

    // Click delete and confirm
    cy.contains('Delete').click();
    cy.on('window:confirm', () => true);

    cy.wait('@deleteBug');
    cy.contains('Bug deleted successfully');
  });
});
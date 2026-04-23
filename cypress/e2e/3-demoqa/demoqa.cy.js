import { TextBoxPage } from "../../pageObjects/textBoxPage";
import { CheckBoxPage } from "../../pageObjects/checkBoxPage";
import { RadioButtonsPage } from "../../pageObjects/radioButtonsPage";

describe('DEMO QA', () => {
  context('Text Box tests', () => {
    beforeEach(() => {
      cy.visit('/text-box');
    })

    it('Set input values and validate', () => {
        // set full name field
        // cy.get("[placeholder='Full Name']").type('Joe');
        TextBoxPage.fullNameField.type('Joe');
        // set email field
        // cy.get("[id='userEmail']").type('random@email.com');
        TextBoxPage.emailField.type('random@email.com');
        // set current address field 
        // cy.get("[placeholder='Current Address']").type('Address A');
        TextBoxPage.currentAddressField.type('Address A');
        // set permanent address field
        TextBoxPage.permanentAddressField.type('Address B');
        // click submit button
        TextBoxPage.submitButton.click();
        // validate output values
        TextBoxPage.nameOutput.should('have.text', 'Name:Joe');
        TextBoxPage.emailOutput.should('have-.text', 'Email:random@email.com');
        TextBoxPage.currentAddressOutput.should('contain.text', 'Current Address :Address A');
        TextBoxPage.permanentAddressOutput.should('contain.text', 'Permananet Address :Address B');
    });

    it('Incorrect email format', () =>{
        TextBoxPage.emailField.should('not.have.class', 'field-error');
        // Set email field to incorrect value
        TextBoxPage.emailField.type('xxx@yyy@zzz.com');
        // Click Submit button
        TextBoxPage.submitButton.click();
        // Validate the red border 
        TextBoxPage.emailField.should('have.class', 'field-error');
    });
  });
  
  context('Check Box tests', () =>{
    beforeEach(() => {
        CheckBoxPage.visit();
    });
    
    it('Check The Notes, Angular, Private, Excel File.doc checkboxes', () =>{
        // Expand Home folder
        // Expand Desktop folder
        // Expand Documents folder
        // Expand Workspace folder
        // Expand office
        // Expand Downloads
        CheckBoxPage.expandCheckbox('Home');
        CheckBoxPage.expandCheckbox('Desktop');
        CheckBoxPage.expandCheckbox('Documents');
        CheckBoxPage.expandCheckbox('WorkSpace');
        CheckBoxPage.expandCheckbox('Office');
        CheckBoxPage.expandCheckbox('Downloads');

        // Check Notes
        // Check Angular
        // Check Private
        // Check Excell File.doc
        CheckBoxPage.checkCheckbox('Notes');
        CheckBoxPage.checkCheckbox('Angular');
        CheckBoxPage.checkCheckbox('Private');
        CheckBoxPage.checkCheckbox('Excel File.doc');

        // Validate that we see the message
        // You have selected : notes angular private excelFile
        CheckBoxPage.resultsOutput.should('contain.text', 
            'You have selected :notesangularprivateexcelFile'
        );
        CheckBoxPage.textSuccess.should('contain.text', 'notes');
        CheckBoxPage.textSuccess.should('contain.text', 'angular');
        CheckBoxPage.textSuccess.should('contain.text', 'private');
        CheckBoxPage.textSuccess.should('contain.text', 'excelFile');
    });

    context('Radio Button tests', () => {
        beforeEach(() =>{
            RadioButtonsPage.visit();
        })

        it.only('Radio buttons', () => {
            // Click on Yes button
            RadioButtonsPage.yesButton.click();
            // Validate that we see the message:
            // You have selected Yes
            RadioButtonsPage.textSuccessOutput.should('have.text', 'Yes');
            // Click on Impressive button
            RadioButtonsPage.impressiveButton.click();
            // Validate that we see the message:
            // You have selected Impressive
            RadioButtonsPage.textSuccessOutput.should('have.text', 'Impressive');
            // Validate that the No button is disabled.
            RadioButtonsPage.noButton.should('have.class', 'disabled');
            RadioButtonsPage.noButton.should('have.attr', 'disabled');
            RadioButtonsPage.noButton.should('be.disabled');
        });
    });
  });
});

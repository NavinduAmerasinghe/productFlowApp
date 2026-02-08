

## Deployment Method

```cmd
cd RecipeCollectionApp
```

```
npm install
```

```cmd
npm run dev
```

## Entity-Relationship Diagram

**RecipeImportCollection**

```mermaid
erDiagram
    Recipes ||--o{ Ingredient : "contains"
    Recipes ||--o{ RecipeTag : "has-Feature-6"
    Recipes ||--o{ ShoppingListItem : "used-for-Feature-4"
    Recipes ||--o{ Scaled_Recipes : "scales-Feature-2"
    Recipes ||--o{ Recipe_Share : "can-share-Feature-3"
    Collections ||--o{ Recipes : "contains-Feature-7"
    ImportedRecipes ||--o{ Recipes : "imports-from-Feature-1"
    
    Recipes {
        string id PK
        string title
        string description
        int servings
        string prepTime
        string cookTime
        string category
        string image
        boolean isFavorite "Feature-7"
        string[] tags "Feature-6"
        string[] steps
        number dateAdded
    }

    Ingredient {
        string name
        int quantity
        string unit
        boolean scalable "Feature-2"
    }

    RecipeTag {
        string tag_id PK
        string recipe_id FK
        string tag_name "Feature-6-Categorization"
        string category_type "Cuisine|Diet|Prep|Meal"
    }

    ShoppingListItem {
        string item_id PK
        string ingredient_name
        int quantity
        string unit
        boolean scalable "Feature-4"
        string[] source_recipes "From-Which-Recipes"
        boolean is_checked
    }

    Scaled_Recipes {
        string id PK
        string recipe_id FK
        int original_servings
        int target_servings
        decimal scale_factor "Feature-2-Calculation"
        number created_at
    }
    
    Scaled_Recipe_Ingredients {
        string id PK
        string scaled_recipe_id FK
        string ingredient_name
        int original_quantity
        int scaled_quantity "Feature-2-Result"
        string unit
        boolean is_scalable
        string note "For-Non-Scalable"
    }
    
    Recipe_Share {
        string share_id PK
        string recipe_id FK
        string share_method "Feature-3-Method"
        string share_url "Feature-3-Link"
        number created_at
        boolean is_active
    }

    Collections {
        string id PK
        string name
        string description
        number dateCreated "Feature-7"
        string[] recipeIds "Stored-As-Array"
        int recipe_count
    }

    ImportedRecipes {
        string id PK
        string source_url "Feature-1-Source"
        string source_hostname
        string original_recipe_id FK
        string import_method "Feature-1-Parser"
        number imported_date
        boolean validation_status
    }
```

## Interface Design

### RecipeImportCollection

```mermaid
erDiagram
    App ||--o{ RecipeCard : "Feature-5-Display"
    App ||--o{ RecipeDetail : "Feature-5-View"
    App ||--o{ RecipeForm : "Feature-5-Create-Edit"
    App ||--o{ RecipeSearch : "Feature-6-Search"
    App ||--o{ RecipeScaler : "Feature-2-Scale"
    App ||--o{ ShoppingListManager : "Feature-4-Generate"
    App ||--o{ CollectionsManager : "Feature-7-Organize"
    App ||--o{ ImportRecipeManager : "Feature-1-Import"
    App ||--o{ ShareManager : "Feature-3-Share"
    
    RecipeCard {
        string recipe_id
        string image
        string title
        string description
        int servings
        string prepTime
        string cookTime
        boolean isFavorite "Feature-7-Toggle"
        string[] tags "Feature-6-Display"
        function onToggleFavorite
        function onClick
    }
    
    RecipeDetail {
        string recipe_id
        string title
        string description
        array ingredients
        array steps
        array tags "Feature-6-Show"
        int servings
        string prepTime
        string cookTime
        string category
        boolean isFavorite
        function onEdit
        function onShare "Feature-3"
    }
    
    RecipeDetail ||--o{ RecipeScaler : "Feature-2-Component"
    
    RecipeScaler {
        int originalServings
        int targetServings "Feature-2-Input"
        decimal scaleFactor "Feature-2-Calculate"
        array ingredients
        array scaledIngredients "Feature-2-Output"
        function calculateScale "Feature-2-Formula"
    }
    
    RecipeForm {
        string mode "Create|Edit-Feature-5"
        string title "Feature-5-Field"
        string description
        string category
        int servings
        string prepTime
        string cookTime
        string image_url
        array ingredients "Feature-5-Array"
        array steps
        array tags "Feature-6-Input"
        function onSubmit
        function onCancel
    }
    
    RecipeSearch {
        string searchQuery "Feature-6-Keyword"
        array selectedTags "Feature-6-Selected"
        string sortBy "Date|Name|Rating"
        array filteredRecipes "Feature-6-Result"
        function filterByTag
        function searchByName
        function applyCombinedFilter
    }
    
    ShoppingListManager {
        array selectedRecipes "Feature-4-Input"
        array mergedIngredients "Feature-4-Processing"
        array shoppingList "Feature-4-Output"
        function combineIngredients "Feature-4-Merge"
        function generateList "Feature-4-Generate"
        function exportList
        function printList
    }
    
    CollectionsManager {
        array allCollections "Feature-7-Data"
        string selectedCollectionId
        function createCollection "Feature-7-Create"
        function renameCollection "Feature-7-Update"
        function deleteCollection "Feature-7-Remove"
        function addRecipeToCollection "Feature-7-Add"
    }
    
    CollectionsManager ||--o{ CollectionCard : "Feature-7-Display"
    
    CollectionCard {
        string collection_id
        string name "Feature-7-Name"
        int recipe_count
        string description
        number dateCreated
        array recipeIds "Feature-7-Contents"
    }
    
    ImportRecipeManager {
        string import_url "Feature-1-Input"
        string loading_status "Feature-1-Processing"
        object parsed_recipe "Feature-1-Parse"
        string validation_status "Feature-1-Validate"
        function parseRecipeFromUrl "Feature-1-Parser"
        function validateImport
        function saveImportedRecipe
    }
    
    ShareManager {
        string recipe_id "Feature-3-Target"
        string share_method "Feature-3-Method"
        string share_url "Feature-3-Generate"
        boolean is_copied
        function generateShareLink "Feature-3-Create"
        function copyToClipboard
        function shareToSocial
    }
```




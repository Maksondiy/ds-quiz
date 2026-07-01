window.QUIZ_QUESTIONS = [
  {
    "id": 1,
    "question": "Consider the following C source code sequence:\nCode:\n#include <stdio.h>\n#include <malloc.h>\n#include <string.h>\n#include <stdlib.h>\n\nstruct Student {\n    int id;\n    char* nume;\n    float medie;\n};\n\nstruct Nod {\n    struct Student st;\n    struct Nod* next;\n};\n\nstruct Nod* insert(struct Nod* p, struct Student s) {\n    struct Nod* nou;\n    nou = (struct Nod*)malloc(sizeof(struct Nod));\n\n    nou->st = s;\n    nou->next = p;\n\n    return nou;\n}\n\nWhich of the following statements is FALSE?",
    "answers": [
      {
        "text": "The insert(struct Nod*, struct Student) function does not generate compile-time or run-time errors.",
        "isCorrect": false
      },
      {
        "text": "The insert(struct Nod*, struct Student) function uses the Nod and Student data types incorrectly.",
        "isCorrect": false
      },
      {
        "text": "The insert(struct Nod*, struct Student) function allocates heap memory for storing one node of the singly linked list.",
        "isCorrect": false
      },
      {
        "text": "The insert(struct Nod*, struct Student) function allocates heap memory for at least two nodes of the singly linked list.",
        "isCorrect": true
      },
      {
        "text": "The insert(struct Nod*, struct Student) function incorrectly initializes the st field of the Student structure.",
        "isCorrect": false
      }
    ],
    "explanation": "The function calls `malloc(sizeof(struct Nod))` exactly once, so it allocates heap memory for exactly ONE node, not two. Therefore the claim that it allocates space for at least two nodes is false. The code is otherwise correct: it links the new node in front of `p` and returns it.",
    "topic": "exam2026"
  },
  {
    "id": 2,
    "question": "In a Breadth-First (BFS) traversal of a graph implemented with a queue, what happens if the start node is NOT marked as visited at the beginning of the traversal?",
    "answers": [
      {
        "text": "The traversal starts correctly, with no problems.",
        "isCorrect": false
      },
      {
        "text": "The search stops prematurely and the traversal does not start.",
        "isCorrect": false
      },
      {
        "text": "The node may be processed (enqueued) multiple times.",
        "isCorrect": true
      },
      {
        "text": "A memory access error is generated.",
        "isCorrect": false
      }
    ],
    "explanation": "Marking the start node as visited before the loop is what prevents it from being re-discovered. If it is left unmarked, then as soon as a neighbor that links back to the start node is examined, the start node looks 'unvisited' and gets enqueued again, so it can be processed more than once (and in a cyclic graph this can cascade into redundant or even unbounded re-enqueuing). It does not by itself stop the traversal or cause a memory access error.",
    "topic": "exam2026"
  },
  {
    "id": 3,
    "question": "What does the following code display?\nCode:\nint queue[5];\nint front = 0;\nint rear = 0;\nqueue[rear++] = 10;\nqueue[rear++] = 20;\nprintf(\"%d\", queue[front++]);",
    "answers": [
      {
        "text": "20",
        "isCorrect": false
      },
      {
        "text": "10",
        "isCorrect": true
      },
      {
        "text": "5",
        "isCorrect": false
      },
      {
        "text": "30",
        "isCorrect": false
      },
      {
        "text": "11",
        "isCorrect": false
      }
    ],
    "explanation": "Two values are enqueued: queue[0]=10 and queue[1]=20. The print uses `queue[front++]`, which reads queue[0] (front is 0) and then increments front. So it prints 10 — the first element inserted (FIFO order).",
    "topic": "exam2026"
  },
  {
    "id": 4,
    "question": "Fill in the blanks with the appropriate tokens so that space is allocated for a node of a binary search tree, the node is initialized, and the memory is freed correctly. What is the correct order of the four blanks?\nCode:\n#include <stdio.h>\n#include <stdlib.h>\n\ntypedef struct Nod {\n    int id;\n    struct Nod* stanga;\n    struct [___1___] dreapta;\n} Nod;\n\nint main() {\n    Nod* rad = (Nod*)malloc(sizeof([___2___]));\n    rad->[___3___] = 101;\n    rad->stanga = NULL;\n    rad->dreapta = NULL;\n    printf(\"%d\", rad->id);\n    free([___4___]);\n    return 0;\n}",
    "answers": [
      {
        "text": "[1] Nod*   [2] Nod   [3] id   [4] rad",
        "isCorrect": true
      },
      {
        "text": "[1] Nod   [2] Nod*   [3] id   [4] rad",
        "isCorrect": false
      },
      {
        "text": "[1] Nod*   [2] Nod*   [3] stanga   [4] rad",
        "isCorrect": false
      },
      {
        "text": "[1] Nod*   [2] Nod   [3] id   [4] NULL",
        "isCorrect": false
      },
      {
        "text": "[1] struct   [2] sizeof   [3] id   [4] rad",
        "isCorrect": false
      }
    ],
    "explanation": "The right child field must have the same pointer type as the left one: `struct Nod* dreapta`, so blank 1 = Nod*. `malloc` must reserve the size of one node: `sizeof(Nod)`, so blank 2 = Nod. The integer key is stored in `rad->id = 101`, so blank 3 = id. Finally `free(rad)` releases the allocated node, so blank 4 = rad.",
    "topic": "exam2026"
  },
  {
    "id": 5,
    "question": "What does the following code do?\nCode:\nint v[1000];\nfor (int i = 0; i < 1000; i++) {\n    v[i] = i % 10;\n}",
    "answers": [
      {
        "text": "Initializes a vector with the values from 0 to 999.",
        "isCorrect": false
      },
      {
        "text": "The vector is empty after execution.",
        "isCorrect": false
      },
      {
        "text": "Creates a matrix.",
        "isCorrect": false
      },
      {
        "text": "Initializes the vector with values from 0 to 9, repeated cyclically.",
        "isCorrect": true
      },
      {
        "text": "Frees the space allocated for a vector with 1000 elements.",
        "isCorrect": false
      }
    ],
    "explanation": "`i % 10` gives the remainder of i divided by 10, which cycles through 0,1,2,...,9,0,1,... as i increases. So the array is filled with the repeating pattern 0..9.",
    "topic": "exam2026"
  },
  {
    "id": 6,
    "question": "Which of the following declarations is a static allocation on the stack for a vector with 10 elements of type int?",
    "answers": [
      {
        "text": "int* v = malloc(10 * sizeof(int));",
        "isCorrect": false
      },
      {
        "text": "int v = { 10 };",
        "isCorrect": false
      },
      {
        "text": "int* v = calloc(10, sizeof(int));",
        "isCorrect": false
      },
      {
        "text": "int v[] = malloc(10);",
        "isCorrect": false
      },
      {
        "text": "int v[10];",
        "isCorrect": true
      }
    ],
    "explanation": "`int v[10];` declares a fixed-size array of 10 ints with automatic storage duration — allocated on the stack at compile time. `malloc`/`calloc` are dynamic (heap) allocation, and the other forms are invalid for this purpose.",
    "topic": "exam2026"
  },
  {
    "id": 7,
    "question": "Fill in the blank spaces in the following code so that a static array for 3 laptops is declared and the price of the second laptop is displayed. What is the correct order of the three blanks?\nCode:\n#include <stdio.h>\n\ntypedef struct {\n    int cod;\n    char model[30];\n    float pret;\n} Laptop;\n\nint main() {\n    Laptop laptopuri[___1___];\n    laptopuri[0].pret = 3500;\n    laptopuri[___2___].pret = 4200;\n    printf(\"%.0f\", laptopuri[1].___3___);\n    return 0;\n}",
    "answers": [
      {
        "text": "[1] 3   [2] 1   [3] pret",
        "isCorrect": true
      },
      {
        "text": "[1] 3   [2] 2   [3] pret",
        "isCorrect": false
      },
      {
        "text": "[1] 1   [2] 3   [3] pret",
        "isCorrect": false
      },
      {
        "text": "[1] 3   [2] 1   [3] cod",
        "isCorrect": false
      },
      {
        "text": "[1] 4   [2] 1   [3] pretul",
        "isCorrect": false
      }
    ],
    "explanation": "The array holds 3 laptops: `Laptop laptopuri[3];` -> blank 1 = 3. The second laptop has index 1: `laptopuri[1].pret = 4200;` -> blank 2 = 1. To display its price we read the `pret` field: `laptopuri[1].pret` -> blank 3 = pret.",
    "topic": "exam2026"
  },
  {
    "id": 8,
    "question": "Consider the following C source code for a hash table implemented with linear probing:\nCode:\n#include <stdio.h>\n#include <malloc.h>\n#include <string.h>\n#include <stdlib.h>\n\n#define ARRAY_SIZE 100\n\nstruct Student {\n    int id;\n    char* name;\n    float avg;\n};\n\nint functieStudent(struct Student* ht, int size, char* studName)\n{\n    char found = 0, i;\n    for (i = 0; i < size && !found; i++)\n    {\n        if ((ht[i].name != 0) && (strcmp(ht[i].name, studName) == 0))\n        {\n            found = 1;\n        }\n    }\n\n    if (found == 1)\n        return i;\n    else\n        return -1;\n}\n\nstruct Student* HTable;\nint size = ARRAY_SIZE;\nHTable = (struct Student*)malloc(size * sizeof(struct Student));\nfor (int i = 0; i < size; i++) {\n    HTable[i].name = NULL;\n}\n\nWhich of the following statements is true?",
    "answers": [
      {
        "text": "The function identifies all elements of type Student stored in the hash table.",
        "isCorrect": false
      },
      {
        "text": "The function incorrectly implements the search operation for the studName parameter when it is not a key in the hash table.",
        "isCorrect": false
      },
      {
        "text": "The parameters of the function insertStudent(struct Student*, int, struct Student) are declared incorrectly with respect to their usage.",
        "isCorrect": false
      },
      {
        "text": "The function correctly implements the search operation for the studName parameter when it is NOT a key in the hash table.",
        "isCorrect": false
      },
      {
        "text": "The function correctly implements the search operation for the studName parameter when it IS a key in the hash table.",
        "isCorrect": true
      }
    ],
    "explanation": "The function scans the table, comparing each stored name with studName using strcmp, and returns the matching index (or -1 if absent). It therefore performs a name-based search and correctly locates studName when that name is actually used as a key in the table. The other statements describe behaviour the function does not have (it is a search, not an insert, and does not enumerate all elements).",
    "topic": "exam2026"
  },
  {
    "id": 9,
    "question": "What is the role of the \"next\" field in a node of a singly linked list?",
    "answers": [
      {
        "text": "Stores the address of the next node.",
        "isCorrect": true
      },
      {
        "text": "Stores the position of the node in the list.",
        "isCorrect": false
      },
      {
        "text": "Stores the size of the list.",
        "isCorrect": false
      },
      {
        "text": "Stores the address of the parent node.",
        "isCorrect": false
      },
      {
        "text": "Stores the address of the previous node.",
        "isCorrect": false
      },
      {
        "text": "Stores the address of the current node.",
        "isCorrect": false
      },
      {
        "text": "Stores the last element in the list.",
        "isCorrect": false
      },
      {
        "text": "Stores the next list.",
        "isCorrect": false
      }
    ],
    "explanation": "In a singly linked list every node holds its data plus a `next` pointer containing the memory address of the following node, which chains the nodes together. The last node's `next` is NULL.",
    "topic": "exam2026"
  },
  {
    "id": 10,
    "question": "Consider the following MaxHeap:\nCode:\n        90\n       /  \\\n      70    50\n     /  \\\n    40    30\n\nAfter two extractions are performed on it and the heapify (sift-down) operation is applied to the whole MaxHeap, which element becomes the root?",
    "answers": [
      {
        "text": "30",
        "isCorrect": false
      },
      {
        "text": "70",
        "isCorrect": false
      },
      {
        "text": "40",
        "isCorrect": false
      },
      {
        "text": "90",
        "isCorrect": false
      },
      {
        "text": "50",
        "isCorrect": true
      }
    ],
    "explanation": "As an array the heap is [90,70,50,40,30]. First extract-max removes 90; the last element 30 moves to the root and sifts down -> [70,40,50,30]. Second extract-max removes 70; again 30 moves to the root and sifts down -> [50,40,30]. The new root is 50.",
    "topic": "exam2026"
  },
  {
    "id": 11,
    "question": "What are the traversal methods of binary search trees?\n(Select one or more.)",
    "answers": [
      {
        "text": "By levels (level-order)",
        "isCorrect": false
      },
      {
        "text": "Inorder",
        "isCorrect": true
      },
      {
        "text": "Postorder",
        "isCorrect": true
      },
      {
        "text": "Preorder",
        "isCorrect": true
      }
    ],
    "explanation": "The classic depth-first traversals of a binary (search) tree are preorder, inorder and postorder; the exam key marks these three. Level-order (breadth-first) traversal also exists, but it was not selected as a correct option here.",
    "topic": "exam2026"
  },
  {
    "id": 12,
    "question": "Complete the following code so that a statically allocated array for 5 students is declared, the average of the first student is set to 9.5, and the average of the first student is displayed. What is the correct order of the three blanks?\nCode:\n#include <stdio.h>\n\ntypedef struct {\n    int id;\n    float medie;\n} Student;\n\nint main() {\n    Student studenti[___1___];\n    ___2___[0].medie = 9.5f;\n    printf(\"%.1f\", studenti[___3___].medie);\n    return 0;\n}",
    "answers": [
      {
        "text": "[1] 5   [2] studenti   [3] 0",
        "isCorrect": true
      },
      {
        "text": "[1] 4   [2] studenti   [3] 1",
        "isCorrect": false
      },
      {
        "text": "[1] 5   [2] Student   [3] 0",
        "isCorrect": false
      },
      {
        "text": "[1] 0   [2] studenti   [3] 5",
        "isCorrect": false
      },
      {
        "text": "[1] 5   [2] medie   [3] id",
        "isCorrect": false
      }
    ],
    "explanation": "The array must hold 5 students: `Student studenti[5];` -> blank 1 = 5. To set the first student's average we use the array variable name: `studenti[0].medie = 9.5f;` -> blank 2 = studenti. The first student has index 0, so we print `studenti[0].medie` -> blank 3 = 0.",
    "topic": "exam2026"
  },
  {
    "id": 13,
    "question": "Consider the following function for inserting a node into a Binary Search Tree. Fill in the two missing lines so the implementation is correct. What is the correct order of the two blanks?\nCode:\nstruct Angajat {\n    char* nume;\n    char id[5];\n    unsigned char varsta;\n    float salariu;\n    char* functie;\n};\ntypedef struct Angajat Angajat;\n\nstruct NodABC {\n    Angajat ang;\n    struct NodABC* stanga, * dreapta;\n};\ntypedef struct NodABC NodABC;\n\nNodABC* inserareNodABC(NodABC* nodABC, Angajat data, unsigned char* flag)\n{\n    if (nodABC != NULL)\n    {\n        if (strcmp(data.id, nodABC->ang.id) < 0)\n        {\n            nodABC->stanga = inserareNodABC(nodABC->stanga, data, flag);\n        }\n        else\n        {\n            if (strcmp(data.id, nodABC->ang.id) > 0)\n            {\n                nodABC->dreapta = inserareNodABC(nodABC->dreapta, data, flag);\n            }\n            else\n            {\n                *flag = 0;\n                ___A___\n            }\n        }\n    }\n    else\n    {\n        NodABC* nou = malloc(sizeof(NodABC));\n        nou->ang = data;\n        nou->stanga = NULL;\n        nou->dreapta = NULL;\n        *flag = 1;\n        ___B___\n    }\n\n    return nodABC;\n}",
    "answers": [
      {
        "text": "[A] return nodABC;   [B] return nou;",
        "isCorrect": true
      },
      {
        "text": "[A] return nou;   [B] return nodABC;",
        "isCorrect": false
      },
      {
        "text": "[A] free(nodABC);   [B] return nou;",
        "isCorrect": false
      },
      {
        "text": "[A] return nodABC;   [B] nou = NULL;",
        "isCorrect": false
      },
      {
        "text": "[A] nodABC = NULL;   [B] free(nou);",
        "isCorrect": false
      }
    ],
    "explanation": "When the key already exists (the innermost else), no node is created: set *flag = 0 and return the unchanged subtree root -> blank A = `return nodABC;`. When a NULL spot is reached, a new node `nou` is allocated and initialized, *flag = 1, and the new node must be returned so the parent links to it -> blank B = `return nou;`.",
    "topic": "exam2026"
  },
  {
    "id": 14,
    "question": "Which of the following statements are true about a statically allocated array (vector) in C?\n(Select one or more.)",
    "answers": [
      {
        "text": "The array can be declared globally or locally.",
        "isCorrect": true
      },
      {
        "text": "Static allocation requires the malloc function.",
        "isCorrect": false
      },
      {
        "text": "The size of the array can be modified at runtime.",
        "isCorrect": false
      },
      {
        "text": "The size of the array is known at compile time.",
        "isCorrect": true
      },
      {
        "text": "The array is allocated on the heap.",
        "isCorrect": false
      }
    ],
    "explanation": "A statically declared array such as `int v[10];` can appear at global scope or inside a function (local), and its size is a compile-time constant. It does NOT use malloc (that is dynamic allocation), its size cannot change during execution, and it lives on the stack or in the data segment, not on the heap.",
    "topic": "exam2026"
  },
  {
    "id": 15,
    "question": "Which statements are true about the declaration float valori[7]; in the C language?\n(Select one or more.)",
    "answers": [
      {
        "text": "The first element of the array is accessed via valori[1].",
        "isCorrect": false
      },
      {
        "text": "The size of the array cannot be changed during execution.",
        "isCorrect": true
      },
      {
        "text": "The array valori can store 7 elements of type float.",
        "isCorrect": true
      },
      {
        "text": "The array valori can store at most 6 real values.",
        "isCorrect": false
      },
      {
        "text": "The last valid element is accessed via valori[6].",
        "isCorrect": true
      }
    ],
    "explanation": "`float valori[7];` reserves 7 float slots indexed 0..6. The first element is valori[0] (not valori[1]) and the last valid element is valori[6]. The capacity is exactly 7 reals (not 6), and as a statically sized array its size is fixed at compile time and cannot change at runtime.",
    "topic": "exam2026"
  },
  {
    "id": 16,
    "question": "The main disadvantage of doubly linked lists is:",
    "answers": [
      {
        "text": "Difficult random access.",
        "isCorrect": false
      },
      {
        "text": "Unpredictable node addresses.",
        "isCorrect": false
      },
      {
        "text": "Difficult traversal.",
        "isCorrect": false
      },
      {
        "text": "Higher memory consumption.",
        "isCorrect": true
      },
      {
        "text": "Slow insertion.",
        "isCorrect": false
      }
    ],
    "explanation": "Each node of a doubly linked list stores two pointers (to the previous and the next node) instead of one, so it uses more memory per node than a singly linked list. In exchange it allows traversal in both directions and O(1) deletion when the node is known.",
    "topic": "exam2026"
  },
  {
    "id": 17,
    "question": "In a binary search tree, on insertion, the new key is placed:\n(Select one or more.)",
    "answers": [
      {
        "text": "Anywhere in the tree.",
        "isCorrect": false
      },
      {
        "text": "In an existing node if it is a duplicate.",
        "isCorrect": false
      },
      {
        "text": "To the left if it is smaller.",
        "isCorrect": true
      },
      {
        "text": "To the right if it is larger.",
        "isCorrect": true
      }
    ],
    "explanation": "A BST keeps its ordering invariant on insertion: starting from the root, the new key goes into the left subtree when it is smaller than the current node and into the right subtree when it is larger, until an empty spot is reached. It is not placed at an arbitrary position, and (in a standard BST) duplicates are not merged into an existing node.",
    "topic": "exam2026"
  },
  {
    "id": 18,
    "question": "Consider the following C source code sequence. State the result of executing the program:\nCode:\n#include <stdio.h>\n\nvoid f(int v[], unsigned char size)\n{\n    unsigned char i;\n    for (i = 0; i < size / sizeof(int); i++)\n        v[i] += 1;\n}\n\nint main()\n{\n    int v[] = { 10, 20 };\n    int* pv = v;\n\n    f(v, sizeof(v));\n\n    printf(\"%d\\n\", pv[0]);\n\n    return 0;\n}",
    "answers": [
      {
        "text": "10",
        "isCorrect": false
      },
      {
        "text": "21",
        "isCorrect": false
      },
      {
        "text": "11",
        "isCorrect": true
      },
      {
        "text": "The application produces a compile error because function f does not accept an array-type argument.",
        "isCorrect": false
      },
      {
        "text": "The application produces a runtime error because the pointer variable pv does not access elements of the array.",
        "isCorrect": false
      }
    ],
    "explanation": "sizeof(v) is 2 ints x 4 bytes = 8, passed as size. The loop runs for i < size / sizeof(int) = 8 / 4 = 2, so it increments v[0] (10 -> 11) and v[1] (20 -> 21). pv points to v, so pv[0] is v[0] = 11.",
    "topic": "exam2026"
  },
  {
    "id": 19,
    "question": "The properties of binary heaps include:\n(Select one or more.)",
    "answers": [
      {
        "text": "Completely sorted nodes.",
        "isCorrect": false
      },
      {
        "text": "Complete binary tree structure.",
        "isCorrect": true
      },
      {
        "text": "Efficient random access.",
        "isCorrect": false
      },
      {
        "text": "Respecting the heap property.",
        "isCorrect": true
      },
      {
        "text": "Always implemented via linked lists.",
        "isCorrect": false
      }
    ],
    "explanation": "A binary heap is a complete binary tree that satisfies the heap property (each parent is >= its children in a max-heap, or <= in a min-heap). It is only partially ordered, not fully sorted; it does not provide efficient random access by value; and it is usually stored in an array, not a linked list.",
    "topic": "exam2026"
  },
  {
    "id": 20,
    "question": "Which statements are true regarding pointers?\n(Select one or more.)",
    "answers": [
      {
        "text": "They can be compared.",
        "isCorrect": true
      },
      {
        "text": "They are always constant.",
        "isCorrect": false
      },
      {
        "text": "They can be incremented.",
        "isCorrect": true
      },
      {
        "text": "They can be added directly (to one another).",
        "isCorrect": false
      },
      {
        "text": "They can have the null value.",
        "isCorrect": true
      }
    ],
    "explanation": "Pointers can be compared (==, !=, and </> within the same array), incremented via pointer arithmetic, and set to NULL. They are not always constant (a pointer variable can be reassigned), and two pointers cannot be added together (only pointer - pointer, or pointer +/- integer, is defined).",
    "topic": "exam2026"
  },
  {
    "id": 21,
    "question": "What are the advantages offered by implementing the chaining mechanism for collision handling in a hash table?\n(Select one or more.)",
    "answers": [
      {
        "text": "Allows duplicate keys for multiple data sets.",
        "isCorrect": false
      },
      {
        "text": "Insertion of all data sets (the table never fills up).",
        "isCorrect": true
      },
      {
        "text": "Removing data sets is simple.",
        "isCorrect": true
      },
      {
        "text": "Avoiding overwriting of data sets.",
        "isCorrect": true
      },
      {
        "text": "The underlying array used has a fixed size.",
        "isCorrect": false
      }
    ],
    "explanation": "With separate chaining each bucket holds a linked list, so colliding elements are appended rather than overwritten, the number of stored elements can exceed the number of buckets (insertions never fail for lack of space), and deletion is simple (just unlink the node). The fixed size of the bucket array is a limitation, not an advantage, and chaining handles collisions of distinct keys rather than being about duplicate keys.",
    "topic": "exam2026"
  },
  {
    "id": 22,
    "question": "Select the characteristics of statically allocated arrays (vectors):\n(Select one or more.)",
    "answers": [
      {
        "text": "The size is fixed.",
        "isCorrect": true
      },
      {
        "text": "They are allocated on the memory stack of the function in which they are declared.",
        "isCorrect": true
      },
      {
        "text": "The size of the array can be set at runtime.",
        "isCorrect": false
      },
      {
        "text": "They must be freed using the free() function.",
        "isCorrect": false
      },
      {
        "text": "They can be resized using the realloc() function.",
        "isCorrect": false
      }
    ],
    "explanation": "A statically allocated array such as int v[10]; has a fixed, compile-time size and, when declared inside a function, lives on the stack. It is not sized at runtime, is never released with free() (no malloc was used), and cannot be resized with realloc() - those operations belong to dynamically allocated memory.",
    "topic": "exam2026"
  },
  {
    "id": 23,
    "question": "Consider the following C source code for a doubly linked list. Which of the following statements is true?\nCode:\nstruct Student {\n    int id;\n    char* nume;\n    char* fac;\n    float avg;\n};\nstruct NodD {\n    struct Student st;\n    struct NodD* next, * prev;\n};\nstruct LD {\n    struct NodD* p, * u;\n};\n\ntypedef struct Student Student;\ntypedef struct NodD NodD;\ntypedef struct LD LD;\n\nLD insert(LD ld, Student s) {\n    NodD* nou = (NodD*)malloc(sizeof(NodD*));\n    nou->st = s;\n    nou->next = ld.p;\n    nou->prev = NULL;\n    if (ld.p == NULL) {\n        ld.u = nou;\n    }\n    else {\n        ld.p->prev = nou;\n    }\n    ld.p = nou;\n\n    return ld;\n}",
    "answers": [
      {
        "text": "The insert(LD, Student) function generates compile errors.",
        "isCorrect": false
      },
      {
        "text": "The insert(LD, Student) function allocates more heap memory than needed to store a node of the doubly linked list.",
        "isCorrect": false
      },
      {
        "text": "The insert(LD, Student) function successfully inserts a node at the beginning of a doubly linked list, with correct allocation of heap memory.",
        "isCorrect": false
      },
      {
        "text": "The insert(LD, Student) function does NOT allocate enough heap memory to store a node of the doubly linked list.",
        "isCorrect": true
      },
      {
        "text": "The insert(LD, Student) function successfully inserts a node at the end of a doubly linked list, with correct allocation of heap memory.",
        "isCorrect": false
      }
    ],
    "explanation": "The bug is `malloc(sizeof(NodD*))`: it reserves only the size of a POINTER (e.g. 8 bytes) instead of `sizeof(NodD)`, the size of a whole node. The node contains a Student plus two pointers, so the allocation is far too small and writing nou->st / nou->next / nou->prev overflows the buffer (undefined behaviour). The linking logic would otherwise insert at the head, but the insertion cannot be considered successful because of the under-allocation.",
    "topic": "exam2026"
  },
  {
    "id": 24,
    "question": "When an array (vector) is passed as a parameter to a function in C, what is actually passed to the function?",
    "answers": [
      {
        "text": "A copy of the entire array.",
        "isCorrect": false
      },
      {
        "text": "The memory address of the first element of the array.",
        "isCorrect": true
      },
      {
        "text": "All elements of the array, individually.",
        "isCorrect": false
      },
      {
        "text": "The size of the array.",
        "isCorrect": false
      },
      {
        "text": "All elements of the array, in a singly linked list.",
        "isCorrect": false
      }
    ],
    "explanation": "In C an array argument decays to a pointer to its first element, so the function receives only that address (not a copy of the data). This is why a function cannot determine an array's length from the parameter alone and why modifying elements through the parameter changes the caller's array.",
    "topic": "exam2026"
  },
  {
    "id": 25,
    "question": "What will the program display?\nCode:\n#include <stdio.h>\n\ntypedef struct Nod {\n    int valoare;\n    struct Nod* next;\n} Nod;\n\nint main() {\n\n    Nod n1, n2;\n\n    n1.valoare = 10;\n    n2.valoare = 20;\n\n    n1.next = &n2;\n    n2.next = NULL;\n\n    printf(\"%d\", n1.next->valoare);\n\n    return 0;\n}",
    "answers": [
      {
        "text": "n2",
        "isCorrect": false
      },
      {
        "text": "10",
        "isCorrect": false
      },
      {
        "text": "20",
        "isCorrect": true
      },
      {
        "text": "0",
        "isCorrect": false
      },
      {
        "text": "NULL",
        "isCorrect": false
      }
    ],
    "explanation": "n1.next is set to &n2, so n1.next points to n2. Therefore n1.next->valoare reads n2.valoare, which is 20.",
    "topic": "exam2026"
  },
  {
    "id": 26,
    "question": "Consider the following implementation of a hash function for a hash table. Which of the following statements is correct?\nCode:\nint hash(char* s) {\n    return s[0] % 10;\n}",
    "answers": [
      {
        "text": "It considers the sum of all ASCII codes in the string.",
        "isCorrect": false
      },
      {
        "text": "The hash function is called recursively.",
        "isCorrect": false
      },
      {
        "text": "The modulo 255 operation is applied.",
        "isCorrect": false
      },
      {
        "text": "It considers the ASCII code of the first character in the string.",
        "isCorrect": true
      },
      {
        "text": "Lowercase letters are ignored.",
        "isCorrect": false
      }
    ],
    "explanation": "s[0] is the first character of the string; in an arithmetic context its value is that character's ASCII code. The function computes (ASCII of first character) % 10, so it uses only the first character, applies modulo 10 (not 255), is not recursive, and does not ignore lowercase letters.",
    "topic": "exam2026"
  },
  {
    "id": 27,
    "question": "The main purpose of a min-heap is:",
    "answers": [
      {
        "text": "Fast random search.",
        "isCorrect": false
      },
      {
        "text": "Fast access to the largest element.",
        "isCorrect": false
      },
      {
        "text": "Fast access to the smallest element.",
        "isCorrect": true
      },
      {
        "text": "Operations on linked lists.",
        "isCorrect": false
      },
      {
        "text": "Fast traversal.",
        "isCorrect": false
      }
    ],
    "explanation": "In a min-heap the heap property guarantees that the smallest element is always at the root, so it can be read in O(1) (and removed in O(log n)). It does not provide fast random search or fast full traversal, and it is not about linked-list operations.",
    "topic": "exam2026"
  },
  {
    "id": 28,
    "question": "Consider the following structure of a node in a binary search tree, and the code sequence below. Which statements are true regarding the code?\n(Select one or more.)\nCode:\ntypedef struct Nod {\n    int id;\n    struct Nod* stanga;\n    struct Nod* dreapta;\n} Nod;\n\nint cauta(Nod* rad, int x) {\n    if (rad == NULL)\n        return 0;\n    if (rad->id == x)\n        return 1;\n    if (x < rad->id)\n        return cauta(rad->stanga, x);\n    return cauta(rad->dreapta, x);\n}",
    "answers": [
      {
        "text": "The function performs binary search in a binary search tree.",
        "isCorrect": true
      },
      {
        "text": "The function dynamically allocates space for the identified node.",
        "isCorrect": false
      },
      {
        "text": "The function returns the value 1 if the searched id exists in the tree.",
        "isCorrect": true
      },
      {
        "text": "The function uses recursion.",
        "isCorrect": true
      },
      {
        "text": "The function returns the useful information of the found node.",
        "isCorrect": false
      },
      {
        "text": "The function searches for the maximum value in the binary search tree.",
        "isCorrect": false
      },
      {
        "text": "The function returns the address of the found node.",
        "isCorrect": false
      }
    ],
    "explanation": "cauta exploits the BST ordering: at each node it goes left when x is smaller and right when x is larger, which is exactly a binary search over the tree (a). It returns 1 when it finds a node whose id equals x and 0 otherwise (c), and it does so by calling itself on the chosen subtree, i.e. recursively (d). It never calls malloc (b), returns an int rather than the node's data (e) or its address (g), and it searches for a specific key x rather than the maximum (f).",
    "topic": "exam2026"
  },
  {
    "id": 29,
    "question": "For the following code sequence, which statements are correct?\n(Select one or more.)\nCode:\n#include <stdlib.h>\n\ntypedef struct Nod {\n    int valoare;\n    struct Nod* next;\n} Nod;\n\nint main() {\n\n    Nod* cap = (Nod*)malloc(sizeof(Nod));\n\n    cap->valoare = 100;\n    cap->next = NULL;\n\n    free(cap);\n\n    return 0;\n}",
    "answers": [
      {
        "text": "A list with no node is created.",
        "isCorrect": false
      },
      {
        "text": "The list contains a single node.",
        "isCorrect": true
      },
      {
        "text": "The node is allocated dynamically.",
        "isCorrect": true
      },
      {
        "text": "A shallow copy is made and a Dangling Pointer appears.",
        "isCorrect": false
      },
      {
        "text": "The space occupied by the node is released correctly.",
        "isCorrect": true
      },
      {
        "text": "The space is not deallocated and the code leaves memory leaks.",
        "isCorrect": false
      },
      {
        "text": "cap->next points to itself.",
        "isCorrect": false
      }
    ],
    "explanation": "malloc(sizeof(Nod)) allocates exactly one node on the heap (c), which becomes a single-node list with cap as head and cap->next = NULL (b). free(cap) then releases that node correctly, so there is no leak (f is false) and no dangling pointer is dereferenced (d is false). A node IS created, so 'a list with no node' is false, and cap->next is NULL rather than pointing to itself (g is false).",
    "topic": "exam2026"
  },
  {
    "id": 30,
    "question": "Complete the missing source code lines (BLANK 1 and BLANK 2) so that the Breadth-First (BFS) traversal implementation is correct. The graph is given as an adjacency matrix and vertices are numbered starting from 1. Which pair of lines is correct?\nCode:\nstruct Nod {\n    unsigned char varfg;\n    struct Nod* next;\n};\n\nunsigned char* parcurgereLatime(unsigned char** mata, unsigned char nr_varfuri, unsigned char varf_start)\n{\n    unsigned char* VIS = (unsigned char*)malloc(nr_varfuri * sizeof(unsigned char));\n    unsigned char* out = (unsigned char*)malloc(nr_varfuri * sizeof(unsigned char));\n    unsigned char k = 0;\n    for (unsigned char i = 0; i < nr_varfuri; i++)\n        VIS[i] = 0;\n    struct Nod* queue = NULL;\n    queue = put(queue, varf_start);\n    VIS[varf_start - 1] = 1;\n    while (queue != NULL)\n    {\n        unsigned char varfe;\n        queue = get(queue, &varfe);\n        /* ___ BLANK 1 ___ */\n        for (unsigned char j = 0; j < nr_varfuri; j++)\n            if (mata[varfe - 1][j] == 1)\n            {\n                if (VIS[j] == 0)\n                {\n                    VIS[j] = 1;\n                    /* ___ BLANK 2 ___ */\n                }\n            }\n    }\n    free(VIS);\n    return out;\n}",
    "answers": [
      {
        "text": "BLANK 1: out[k++] = varfe;   BLANK 2: queue = put(queue, j + 1);",
        "isCorrect": true
      },
      {
        "text": "BLANK 1: out[k++] = varfe;   BLANK 2: queue = put(queue, j);",
        "isCorrect": false
      },
      {
        "text": "BLANK 1: varfe = out[k++];   BLANK 2: queue = put(queue, j + 1);",
        "isCorrect": false
      },
      {
        "text": "BLANK 1: out[k] = varfe;   BLANK 2: queue = get(queue, j + 1);",
        "isCorrect": false
      },
      {
        "text": "BLANK 1: printf(\"%d \", varfe);   BLANK 2: queue = put(queue, j + 1);",
        "isCorrect": false
      }
    ],
    "explanation": "After dequeuing a vertex with get(), it must be recorded in the output array: out[k++] = varfe; stores it and advances the write index. When an unvisited neighbor j is found, it must be enqueued. Because vertices are 1-indexed (note VIS[varf_start - 1] and mata[varfe - 1][j]), the matrix column j corresponds to vertex number j + 1, so the correct enqueue is queue = put(queue, j + 1);. The other pairs either fail to advance k, reverse the assignment, use get() instead of put(), forget the +1 offset, or only print instead of filling out (which the function returns).",
    "topic": "exam2026"
  },
  {
    "id": 31,
    "question": "Select the characteristics specific to dynamically allocated arrays (vectors):\n(Select one or more.)",
    "answers": [
      {
        "text": "The elements will be accessed through the index operator ( [] ).",
        "isCorrect": true
      },
      {
        "text": "The space is allocated on the stack using the malloc() function.",
        "isCorrect": false
      },
      {
        "text": "The space is allocated at compile time.",
        "isCorrect": false
      },
      {
        "text": "The allocated memory must be freed at the end using the free() function.",
        "isCorrect": true
      },
      {
        "text": "The size of the allocated array can be set at runtime.",
        "isCorrect": true
      }
    ],
    "explanation": "A dynamically allocated array (e.g. int* v = malloc(n * sizeof(int));) lives on the heap, its size n can be a value computed at runtime, its elements are still accessed with the [] operator (v[i]), and it must be released with free() to avoid leaks. malloc allocates on the heap (not the stack) and at runtime (not at compile time), so those two statements are false.",
    "topic": "exam2026"
  },
  {
    "id": 32,
    "question": "Consider the following C source code. Which of the following statements is true regarding the second code sequence, where prim represents the address of the first node of a singly linked list whose fields of pointer type are dynamically allocated?\nCode:\n#include <stdio.h>\n#include <malloc.h>\n#include <string.h>\n#include <stdlib.h>\n\nstruct Student {\n    int id;\n    char* nume;\n    float medie;\n};\n\nstruct Nod {\n    struct Student st;\n    struct Nod* next;\n};\n\nstruct Student delete(struct Nod** p) {\n    struct Nod* tmp = *p;\n    struct Student s;\n    if (tmp) {\n        if (tmp->next) {\n            while (tmp->next->next)\n                tmp = tmp->next;\n            s = tmp->next->st;\n\n            free(tmp->next);\n            tmp->next = NULL;\n        }\n        else {\n            s = tmp->st;\n\n            free(tmp);\n            *p = NULL;\n        }\n    }\n\n    return s;\n}\n\n// calling sequence:\nstruct Nod* prim = NULL;\n// ... secventa creare si populare lista simpla\n// gestionata prin variabila locala prim\nstruct Student new_student;\nwhile (prim != NULL)\n{\n    new_student = delete(&prim);\n}",
    "answers": [
      {
        "text": "Only the first node of the singly linked list is removed, and the other nodes can no longer be referenced (accessed) after the call to delete(struct Nod**).",
        "isCorrect": false
      },
      {
        "text": "All nodes of the singly linked list are deleted, but the deallocation of heap memory is not complete, resulting in memory leaks at the application level.",
        "isCorrect": true
      },
      {
        "text": "The code sequence that calls delete(struct Nod**) generates runtime errors.",
        "isCorrect": false
      },
      {
        "text": "The code sequence that calls delete(struct Nod**) is incorrect, generating compile-time errors.",
        "isCorrect": false
      },
      {
        "text": "The singly linked list is deleted completely and correctly from the point of view of heap memory deallocation.",
        "isCorrect": false
      }
    ],
    "explanation": "delete() removes the LAST node on each call (it walks to the second-to-last node, frees tmp->next, and unlinks it; when only one node remains it frees it and sets *p = NULL). Called in the loop while (prim != NULL), it therefore frees every Nod structure, so the list does become empty (no runtime/compile error, and the first node is not the only one removed). However, each Student contains a dynamically allocated char* nume (and similar fields); freeing the Nod does not free those strings, and the returned Student is a shallow copy that is never freed either. So heap deallocation is incomplete: the node structures are freed but the strings leak.",
    "topic": "exam2026"
  },
  {
    "id": 33,
    "question": "For an array of real values declared as: float valori[10]; which expressions correctly refer to the element at index 3 (the 4th element)?\n(Select one or more.)",
    "answers": [
      {
        "text": "3[valori]",
        "isCorrect": false
      },
      {
        "text": "valori[3]",
        "isCorrect": true
      },
      {
        "text": "valori[4]",
        "isCorrect": false
      },
      {
        "text": "(*valori*3)",
        "isCorrect": false
      },
      {
        "text": "*(valori+3)",
        "isCorrect": true
      }
    ],
    "explanation": "valori[3] is the direct subscript for index 3, and *(valori+3) is the equivalent pointer form (since a[i] is defined as *(a+i)), so both name the 4th element. valori[4] is index 4 (the 5th element), and (*valori*3) means (*valori)*3 = valori[0]*3, an arithmetic value, not element 3. (Note: 3[valori] is in fact also legal C and equals valori[3] because subscripting is commutative, but it was not among the expected answers on the exam.)",
    "topic": "exam2026"
  },
  {
    "id": 34,
    "question": "Which sequence correctly checks whether a singly linked list contains no elements?\n(Select one or more.)\nCode:\nstruct _Node\n{\n    Student* info;\n    struct _Node* next;\n};\ntypedef struct _Node    Node;\ntypedef struct _Node*   PNode;",
    "answers": [
      {
        "text": "Node head; ... if (head == NULL);",
        "isCorrect": false
      },
      {
        "text": "Node head; ... if (sizeof(head) == 0);",
        "isCorrect": false
      },
      {
        "text": "Node head; ... if (!head->info);",
        "isCorrect": false
      },
      {
        "text": "PNode head; ... if (head == NULL);",
        "isCorrect": true
      },
      {
        "text": "Node* head; ... if (head == 0);",
        "isCorrect": true
      }
    ],
    "explanation": "An empty list is represented by a head POINTER equal to NULL. Both PNode head (PNode is struct _Node*) and Node* head declare head as a pointer, so if (head == NULL) and if (head == 0) correctly detect the empty list (NULL is 0). The other options declare head as a Node value (a whole struct), so comparing it to NULL or using head->info is invalid, and sizeof(head) is the struct's size, which is never 0.",
    "topic": "exam2026"
  },
  {
    "id": 35,
    "question": "Identify the problem in the following source code sequence:\nCode:\nint* p;\n*p = 10;",
    "answers": [
      {
        "text": "The variable p is allocated in the code segment (read-only), so it cannot be modified.",
        "isCorrect": false
      },
      {
        "text": "The pointer is constant.",
        "isCorrect": false
      },
      {
        "text": "The memory is not allocated before use.",
        "isCorrect": true
      },
      {
        "text": "The variable p contains the null address.",
        "isCorrect": false
      },
      {
        "text": "The value 10 cannot be modified.",
        "isCorrect": false
      }
    ],
    "topic": "sdd_test"
  },
  {
    "id": 36,
    "question": "Which of the following statements are true about a pointer variable in the C language?",
    "answers": [
      {
        "text": "It can be used in any arithmetic calculation.",
        "isCorrect": false
      },
      {
        "text": "It has a dedicated syntax for declaration.",
        "isCorrect": true
      },
      {
        "text": "It stores a memory address.",
        "isCorrect": true
      },
      {
        "text": "It can only be used to access data segments.",
        "isCorrect": false
      },
      {
        "text": "It can only be used to access heap memory.",
        "isCorrect": false
      }
    ],
    "topic": "sdd_test"
  },
  {
    "id": 37,
    "question": "State the result of executing the application below:\nCode:\nint v[] = {10, 20};\nint *pv = v;\nprintf(\"v[0] = %d, pv[0] = %d\\n\", v[0], pv[0]);",
    "answers": [
      {
        "text": "v[0] = 10, pv[0] = 20",
        "isCorrect": false
      },
      {
        "text": "v[0] = 10, pv[0] = 0",
        "isCorrect": false
      },
      {
        "text": "Compilation error: the [] operator does not apply to a pointer.",
        "isCorrect": false
      },
      {
        "text": "Compilation error: the address of an array cannot be assigned to a pointer.",
        "isCorrect": false
      },
      {
        "text": "v[0] = 10, pv[0] = 10",
        "isCorrect": true
      }
    ],
    "topic": "sdd_test"
  },
  {
    "id": 38,
    "question": "State the result of executing the application below:\nCode:\nint* pc, c, d;\npc = (int*)malloc(sizeof(int));\npc[0] = -10;\nc = *pc + 11;\nd = c + 1;\nprintf(\"c = %d, d = %d, *pc = %d\\n\", c, d, *pc);\nfree(pc);",
    "answers": [
      {
        "text": "c = 1, d = 2, *pc = -10",
        "isCorrect": true
      },
      {
        "text": "c = 1, d = 1, *pc = -10",
        "isCorrect": false
      },
      {
        "text": "Compilation error: c and d are not modified correctly.",
        "isCorrect": false
      },
      {
        "text": "c = -10, d = -9, *pc = -10",
        "isCorrect": false
      },
      {
        "text": "Runtime error: not enough heap space is allocated.",
        "isCorrect": false
      }
    ],
    "topic": "sdd_test"
  },
  {
    "id": 39,
    "question": "Complete the code to correctly free the space occupied by a dynamically allocated array (blank 1 / blank 2):\nCode:\nint* v = malloc(nrEl * sizeof(int));\n/* ... */\n[ spațiu 1 ](v);\nv = [ spațiu 2 ];",
    "answers": [
      {
        "text": "free(v);  v = NULL;",
        "isCorrect": true
      },
      {
        "text": "delete(v);  v = NULL;",
        "isCorrect": false
      },
      {
        "text": "free(v);  v = malloc(nrEl);",
        "isCorrect": false
      },
      {
        "text": "clear(v);  v = NULL;",
        "isCorrect": false
      },
      {
        "text": "clean(v);  v = NULL;",
        "isCorrect": false
      }
    ],
    "topic": "sdd_test"
  },
  {
    "id": 40,
    "question": "Which statement is true about the pointer variable p at the moment the Heap memory is deallocated by calling free(p)?",
    "answers": [
      {
        "text": "It keeps its content, i.e. the Heap memory address obtained at allocation time.",
        "isCorrect": true
      },
      {
        "text": "The variable p is deallocated from the Stack segment where it was allocated.",
        "isCorrect": false
      },
      {
        "text": "The data is copied into Stack memory where it will be accessed through the pointer p.",
        "isCorrect": false
      },
      {
        "text": "It is reset to the null pointer.",
        "isCorrect": false
      },
      {
        "text": "It is rewritten with a different Heap memory address.",
        "isCorrect": false
      }
    ],
    "topic": "sdd_test"
  },
  {
    "id": 41,
    "question": "What value is printed after running the code sequence?\nCode:\nint v[5] = { 1, 2, 3, 4, 5 };\nprintf(\"%d\", v[3]);",
    "answers": [
      {
        "text": "5",
        "isCorrect": false
      },
      {
        "text": "2",
        "isCorrect": false
      },
      {
        "text": "4",
        "isCorrect": true
      },
      {
        "text": "3",
        "isCorrect": false
      },
      {
        "text": "1",
        "isCorrect": false
      }
    ],
    "topic": "sdd_test"
  },
  {
    "id": 42,
    "question": "If an array is declared as char mesaj[10], what is the valid index for the last element of this array?",
    "answers": [
      {
        "text": "9",
        "isCorrect": true
      },
      {
        "text": "last",
        "isCorrect": false
      },
      {
        "text": "mesaj + 1",
        "isCorrect": false
      },
      {
        "text": "mesaj - 1",
        "isCorrect": false
      },
      {
        "text": "10",
        "isCorrect": false
      }
    ],
    "topic": "sdd_test"
  },
  {
    "id": 43,
    "question": "Select the characteristics of statically allocated arrays:",
    "answers": [
      {
        "text": "They must be freed using the free() function",
        "isCorrect": false
      },
      {
        "text": "The array size can be set at runtime",
        "isCorrect": false
      },
      {
        "text": "The size is fixed",
        "isCorrect": true
      },
      {
        "text": "They are allocated on the memory stack of the function in which they are declared",
        "isCorrect": true
      },
      {
        "text": "They can be resized using the realloc() function",
        "isCorrect": false
      }
    ],
    "topic": "sdd_test"
  },
  {
    "id": 44,
    "question": "What does the chaining mechanism in a hash table involve?",
    "answers": [
      {
        "text": "Using an auxiliary array.",
        "isCorrect": false
      },
      {
        "text": "Computing a hash function.",
        "isCorrect": false
      },
      {
        "text": "Handling collisions through a list of elements.",
        "isCorrect": true
      },
      {
        "text": "Duplicating data sets in memory.",
        "isCorrect": false
      },
      {
        "text": "Translating the hash value into ASCII codes.",
        "isCorrect": false
      }
    ],
    "topic": "sdd_test"
  },
  {
    "id": 45,
    "question": "What data structure is used to implement the chaining mechanism for a hash table?",
    "answers": [
      {
        "text": "The tree structure.",
        "isCorrect": false
      },
      {
        "text": "The Heap structure.",
        "isCorrect": false
      },
      {
        "text": "Matrix.",
        "isCorrect": false
      },
      {
        "text": "Singly linked list.",
        "isCorrect": true
      },
      {
        "text": "Array.",
        "isCorrect": false
      }
    ],
    "topic": "sdd_test"
  },
  {
    "id": 46,
    "question": "Which of the following statements are true about the code sequence?\nCode:\n#define DIM 100\nstruct Nod** hTable;\nhTable = (struct Nod**)malloc(sizeof(struct Nod*) * DIM);\nfor (int i = 0; i < DIM; i++)\n    hTable[i] = NULL;",
    "answers": [
      {
        "text": "The array elements are initialized with the value of a null pointer.",
        "isCorrect": true
      },
      {
        "text": "It initializes an array of 100 elements of type Nod*.",
        "isCorrect": true
      },
      {
        "text": "It allocates and initializes the support structure for a hash table with a chaining mechanism.",
        "isCorrect": true
      },
      {
        "text": "It allocates an array of size 100 elements.",
        "isCorrect": true
      },
      {
        "text": "It initializes an array of 100 elements of type Nod.",
        "isCorrect": false
      }
    ],
    "topic": "sdd_test"
  },
  {
    "id": 47,
    "question": "Hash table with linear probing. Which statement is true about the search function?\nCode:\nint functieStudent(struct Student* ht, int size, char* studName){\n  char found = 0, i;\n  for (i = 0; i < size && !found; i++)\n    if (ht[i].name != NULL && strcmp(ht[i].name, studName)==0)\n      found = 1;\n  if (found == 1) return i;\n  else return -1;\n}",
    "answers": [
      {
        "text": "It correctly implements the search if studName is a key in the hash table.",
        "isCorrect": true
      },
      {
        "text": "It incorrectly implements the search if studName is not a key.",
        "isCorrect": false
      },
      {
        "text": "The parameters of the insertStudent(...) function are declared incorrectly.",
        "isCorrect": false
      },
      {
        "text": "It correctly implements the search if studName is not a key.",
        "isCorrect": false
      },
      {
        "text": "It identifies all Student elements stored in the table.",
        "isCorrect": false
      }
    ],
    "topic": "sdd_test"
  },
  {
    "id": 48,
    "question": "Hash table with chaining, using the student's name as the key. Which statement is correct about the search function?\nCode:\nstruct Student cautaInTable(struct Nod** hab, int size, char* nume){\n  int index = calculPozitie(nume, size);\n  struct Nod* tmp = hab[index];\n  while (tmp){\n    if (strcmp(tmp->std.nume, nume)==0){ /* ... */ }\n    tmp = tmp->next;\n  }\n  /* ... */\n}",
    "answers": [
      {
        "text": "Incorrect: the hash function allows direct access to the list of students that caused a conflict.",
        "isCorrect": false
      },
      {
        "text": "Incorrect: the hash function generates values outside the allocated area.",
        "isCorrect": false
      },
      {
        "text": "Incorrect: the hash function cannot be used for a student name.",
        "isCorrect": false
      },
      {
        "text": "Correct: it uses exclusively sequential access to the stored data.",
        "isCorrect": false
      },
      {
        "text": "Correct: it uses the hash function followed by the sequential search for the student.",
        "isCorrect": true
      }
    ],
    "topic": "sdd_test"
  },
  {
    "id": 49,
    "question": "Which of the following statements are true about a singly linked list structure?",
    "answers": [
      {
        "text": "A singly linked list is a linear structure.",
        "isCorrect": true
      },
      {
        "text": "It is a dynamic structure: nodes can be added/removed at any time, without knowing their number in advance.",
        "isCorrect": true
      },
      {
        "text": "Two different nodes are heterogeneous in terms of the data they store.",
        "isCorrect": false
      },
      {
        "text": "The elements are referenced by sequential access.",
        "isCorrect": true
      },
      {
        "text": "Two different nodes are homogeneous in terms of the data they store.",
        "isCorrect": true
      },
      {
        "text": "Each node stores several elements of the same type.",
        "isCorrect": false
      }
    ],
    "topic": "sdd_test"
  },
  {
    "id": 50,
    "question": "For efficient deletion of arbitrary nodes, the most suitable structure is:",
    "answers": [
      {
        "text": "Binary heap",
        "isCorrect": false
      },
      {
        "text": "Doubly linked list",
        "isCorrect": true
      },
      {
        "text": "Singly linked list",
        "isCorrect": false
      },
      {
        "text": "Circular singly linked list",
        "isCorrect": false
      },
      {
        "text": "Static array",
        "isCorrect": false
      }
    ],
    "topic": "sdd_test"
  },
  {
    "id": 51,
    "question": "Advantages of linked lists over heaps:",
    "answers": [
      {
        "text": "The highest efficiency in sorting",
        "isCorrect": false
      },
      {
        "text": "Simplified dynamic management in certain contexts",
        "isCorrect": true
      },
      {
        "text": "Faster random access",
        "isCorrect": false
      },
      {
        "text": "Simpler insertions/deletions at known positions",
        "isCorrect": true
      },
      {
        "text": "Direct access to the min/max element",
        "isCorrect": false
      }
    ],
    "topic": "sdd_test"
  },
  {
    "id": 52,
    "question": "After traversing the list to the last node, which code correctly adds a new node with value 4 at the end of the list?\nCode:\nwhile (current->next != NULL){\n    current = current->next;\n}\n/* punctul A */",
    "answers": [
      {
        "text": "current->info = 4;",
        "isCorrect": false
      },
      {
        "text": "current->next->next = malloc(sizeof(Node)); current->next->next->info = 4;",
        "isCorrect": false
      },
      {
        "text": "current->next = malloc(sizeof(Node)); current->next->info = 4; current->next->next = NULL;",
        "isCorrect": true
      },
      {
        "text": "current = malloc(sizeof(Node)); current->info = 4;",
        "isCorrect": false
      },
      {
        "text": "current->next = malloc(sizeof(Node)); current = current->next; current->info = 4; current->next = NULL;",
        "isCorrect": true
      }
    ],
    "topic": "sdd_test"
  },
  {
    "id": 53,
    "question": "Which is the correct statement about the function below?\nCode:\nStudent functionList(Node** head){\n  Student s = {...};\n  if (*head != NULL){\n    s = (*head)->info;\n    Node* tmp = *head;\n    if ((*head)->next != (*head)){\n      tmp->prev->next = tmp->next;\n      tmp->next->prev = tmp->prev;\n      *head = tmp->next;\n    } else { *head = NULL; }\n    free(tmp);\n  }\n  return s;\n}",
    "answers": [
      {
        "text": "It inserts an element at the beginning of a singly linked list.",
        "isCorrect": false
      },
      {
        "text": "It inserts a node at the beginning of a circular doubly linked list.",
        "isCorrect": false
      },
      {
        "text": "The head of the list is passed by value so that it is not updated.",
        "isCorrect": false
      },
      {
        "text": "It returns the useful data held in the head of the list.",
        "isCorrect": true
      },
      {
        "text": "It deletes the container corresponding to the first node of the list.",
        "isCorrect": true
      }
    ],
    "topic": "sdd_test"
  },
  {
    "id": 54,
    "question": "Operations applicable to binary search trees include:",
    "answers": [
      {
        "text": "Searching a node by a certain key value",
        "isCorrect": true
      },
      {
        "text": "Post-order traversal",
        "isCorrect": true
      },
      {
        "text": "Topological sort",
        "isCorrect": false
      },
      {
        "text": "Inserting a new node",
        "isCorrect": true
      }
    ],
    "topic": "sdd_test"
  },
  {
    "id": 55,
    "question": "In which fields are trees used as applied data structures?",
    "answers": [
      {
        "text": "Defining the tree structure of a website",
        "isCorrect": true
      },
      {
        "text": "Organizing files within an operating system",
        "isCorrect": true
      },
      {
        "text": "Org charts or hierarchical structures in companies",
        "isCorrect": true
      },
      {
        "text": "Implementing sequential searches",
        "isCorrect": false
      }
    ],
    "topic": "sdd_test"
  },
  {
    "id": 56,
    "question": "Which value can be the key of the root node after deleting node 55 from the binary search tree whose level representation is 55-33-77-11-44-66-88?",
    "answers": [
      {
        "text": "44",
        "isCorrect": true
      },
      {
        "text": "66",
        "isCorrect": true
      },
      {
        "text": "77",
        "isCorrect": false
      },
      {
        "text": "88",
        "isCorrect": false
      }
    ],
    "topic": "sdd_test"
  },
  {
    "id": 57,
    "question": "Which search method do we use to find a node in a tree?",
    "answers": [
      {
        "text": "Bubble Sort",
        "isCorrect": false
      },
      {
        "text": "The selection method",
        "isCorrect": false
      },
      {
        "text": "Divide and Conquer",
        "isCorrect": true
      },
      {
        "text": "The counting method",
        "isCorrect": false
      }
    ],
    "topic": "sdd_test"
  },
  {
    "id": 58,
    "question": "Binary search trees are:",
    "answers": [
      {
        "text": "arbitrary trees",
        "isCorrect": false
      },
      {
        "text": "binary trees",
        "isCorrect": true
      }
    ],
    "topic": "sdd_test"
  },
  {
    "id": 59,
    "question": "Given a node X with 2 children and Y the (in-order) successor of X, which statement is true?",
    "answers": [
      {
        "text": "Y has no right child",
        "isCorrect": false
      },
      {
        "text": "Y has no left child",
        "isCorrect": true
      },
      {
        "text": "None of the above",
        "isCorrect": false
      },
      {
        "text": "Y has 2 children",
        "isCorrect": false
      }
    ],
    "topic": "sdd_test"
  },
  {
    "id": 60,
    "question": "Which of the following statements is false?",
    "answers": [
      {
        "text": "The left and right subtrees should also be binary search trees",
        "isCorrect": false
      },
      {
        "text": "None of the above",
        "isCorrect": true
      },
      {
        "text": "The right child is always greater than its parent",
        "isCorrect": false
      },
      {
        "text": "The left child is always smaller than its parent",
        "isCorrect": false
      }
    ],
    "topic": "sdd_test"
  },
  {
    "id": 61,
    "question": "Which traversal prints the elements of a binary search tree in ascending (sorted) order?",
    "answers": [
      {
        "text": "In-order",
        "isCorrect": true
      },
      {
        "text": "Pre-order",
        "isCorrect": false
      },
      {
        "text": "Post-order",
        "isCorrect": false
      },
      {
        "text": "Level-order",
        "isCorrect": false
      }
    ],
    "topic": "sdd_test"
  },
  {
    "id": 62,
    "question": "What can be said about the in-order traversal of a binary search tree?",
    "answers": [
      {
        "text": "No correct answer",
        "isCorrect": false
      },
      {
        "text": "It traverses the tree in descending order",
        "isCorrect": false
      },
      {
        "text": "It traverses the tree in ascending order",
        "isCorrect": true
      },
      {
        "text": "It traverses the tree at random",
        "isCorrect": false
      }
    ],
    "topic": "sdd_test"
  },
  {
    "id": 63,
    "question": "The height of a randomly built binary search tree is:",
    "answers": [
      {
        "text": "The distance from the first to the last node in the left subtree",
        "isCorrect": false
      },
      {
        "text": "No correct answer",
        "isCorrect": false
      },
      {
        "text": "O(log n)",
        "isCorrect": true
      },
      {
        "text": "The distance from the first to the last node",
        "isCorrect": false
      }
    ],
    "topic": "sdd_test"
  },
  {
    "id": 64,
    "question": "In a post-order traversal, the root nodes appear at the end.",
    "answers": [
      {
        "text": "True",
        "isCorrect": true
      },
      {
        "text": "False",
        "isCorrect": false
      }
    ],
    "topic": "sdd_test"
  },
  {
    "id": 65,
    "question": "In a binary search tree, a new value is always inserted as:",
    "answers": [
      {
        "text": "a leaf",
        "isCorrect": true
      },
      {
        "text": "anywhere",
        "isCorrect": false
      },
      {
        "text": "next to the largest element",
        "isCorrect": false
      },
      {
        "text": "the root",
        "isCorrect": false
      }
    ],
    "topic": "sdd_test"
  },
  {
    "id": 66,
    "question": "In a binary search tree, the value associated with the right child of a node is always:",
    "answers": [
      {
        "text": "greater than the node's value",
        "isCorrect": true
      },
      {
        "text": "greater than or equal to the node's value",
        "isCorrect": false
      },
      {
        "text": "smaller than the node's value",
        "isCorrect": false
      },
      {
        "text": "smaller than or equal to the node's value",
        "isCorrect": false
      }
    ],
    "topic": "sdd_test"
  },
  {
    "id": 67,
    "question": "The non-recursive traversal of a binary tree can be done using a:",
    "answers": [
      {
        "text": "doubly linked list",
        "isCorrect": false
      },
      {
        "text": "hash table",
        "isCorrect": false
      },
      {
        "text": "singly linked list",
        "isCorrect": false
      },
      {
        "text": "stack",
        "isCorrect": true
      }
    ],
    "topic": "sdd_test"
  },
  {
    "id": 68,
    "question": "The main method for solving problems with binary trees is:",
    "answers": [
      {
        "text": "permutations",
        "isCorrect": false
      },
      {
        "text": "recursion",
        "isCorrect": true
      },
      {
        "text": "backtracking",
        "isCorrect": false
      }
    ],
    "topic": "sdd_test"
  },
  {
    "id": 69,
    "question": "The search time for binary trees (in the worst case) is identical to that of:",
    "answers": [
      {
        "text": "a singly linked list",
        "isCorrect": true
      },
      {
        "text": "a hash table",
        "isCorrect": false
      },
      {
        "text": "a doubly linked list",
        "isCorrect": false
      }
    ],
    "topic": "sdd_test"
  },
  {
    "id": 70,
    "question": "All binary search trees are balanced.",
    "answers": [
      {
        "text": "True",
        "isCorrect": false
      },
      {
        "text": "False",
        "isCorrect": true
      }
    ],
    "topic": "sdd_test"
  },
  {
    "id": 71,
    "question": "Which of the following are cases where a right-left rotation is used in an AVL tree?",
    "answers": [
      {
        "text": "Left imbalance with a right child",
        "isCorrect": false
      },
      {
        "text": "The root has balance factor -2 and the left child +1",
        "isCorrect": false
      },
      {
        "text": "The balance factor is 0",
        "isCorrect": false
      },
      {
        "text": "The root has balance factor +2 and the right child -1",
        "isCorrect": true
      }
    ],
    "topic": "sdd_test"
  },
  {
    "id": 72,
    "question": "What types of rotations are applied to rebalance an AVL tree?",
    "answers": [
      {
        "text": "Left-right rotation",
        "isCorrect": true
      },
      {
        "text": "Left rotation",
        "isCorrect": true
      },
      {
        "text": "Right-left rotation",
        "isCorrect": true
      },
      {
        "text": "Right rotation",
        "isCorrect": true
      }
    ],
    "topic": "sdd_test"
  },
  {
    "id": 73,
    "question": "A binary tree is balanced when:",
    "answers": [
      {
        "text": "one of the nodes' balance factors is 0",
        "isCorrect": false
      },
      {
        "text": "all balance factors equal the sum of the nodes",
        "isCorrect": false
      },
      {
        "text": "one of the balance factors equals the sum of the nodes",
        "isCorrect": false
      },
      {
        "text": "all the nodes' balance factors are -1, 0, +1",
        "isCorrect": true
      }
    ],
    "topic": "sdd_test"
  },
  {
    "id": 74,
    "question": "AVL trees are also called ___ trees:",
    "answers": [
      {
        "text": "connected",
        "isCorrect": false
      },
      {
        "text": "balanced",
        "isCorrect": true
      },
      {
        "text": "sorted",
        "isCorrect": false
      },
      {
        "text": "unbalanced",
        "isCorrect": false
      }
    ],
    "topic": "sdd_test"
  },
  {
    "id": 75,
    "question": "AVL trees are ordered binary trees that additionally have a balance property:",
    "answers": [
      {
        "text": "the height of the left subtree equals the height of the right subtree",
        "isCorrect": false
      },
      {
        "text": "the height of the left subtree differs from that of the right by at least one unit",
        "isCorrect": false
      },
      {
        "text": "the height of the left subtree differs from that of the right by at most one unit",
        "isCorrect": true
      },
      {
        "text": "the height of the right subtree differs from that of the left by at most one unit",
        "isCorrect": true
      }
    ],
    "topic": "sdd_test"
  },
  {
    "id": 76,
    "question": "The characteristic of a balanced binary search tree is that:",
    "answers": [
      {
        "text": "The number of nodes in the left subtree differs from that of the right subtree by exactly one unit",
        "isCorrect": false
      },
      {
        "text": "The height of the left subtree differs from that of the right by exactly one unit",
        "isCorrect": false
      },
      {
        "text": "The height of the left subtree differs from that of the right by at most one unit",
        "isCorrect": true
      },
      {
        "text": "The number of nodes in the left subtree differs from that of the right subtree by at most one unit",
        "isCorrect": false
      }
    ],
    "topic": "sdd_test"
  },
  {
    "id": 77,
    "question": "Which of the following statements is true about AVL trees?",
    "answers": [
      {
        "text": "Inserting a node involves traversing from the root to the insertion position, followed by the reverse traversal from the inserted node back to the root.",
        "isCorrect": true
      },
      {
        "text": "AVL trees are traversed only once, from the insertion position to the root.",
        "isCorrect": false
      },
      {
        "text": "AVL trees are traversed only once, from the root to the insertion position.",
        "isCorrect": false
      }
    ],
    "topic": "sdd_test"
  },
  {
    "id": 78,
    "question": "Which of the following statements is correct?",
    "answers": [
      {
        "text": "An AVL tree has the balance factor of each node in the set {-1, 0, +1}",
        "isCorrect": false
      },
      {
        "text": "An AVL tree is a balanced binary search tree.",
        "isCorrect": false
      },
      {
        "text": "All options are correct",
        "isCorrect": true
      },
      {
        "text": "Rotating a tree can be done by left or right rotation",
        "isCorrect": false
      }
    ],
    "topic": "sdd_test"
  },
  {
    "id": 79,
    "question": "Which of the following statements is wrong?",
    "answers": [
      {
        "text": "Perfectly balanced trees: for each node, the difference between the number of nodes of the right and left subtrees takes values in {-1, 0, +1}",
        "isCorrect": false
      },
      {
        "text": "Balanced trees are divided into perfectly balanced, imperfectly balanced, and unequally balanced",
        "isCorrect": false
      },
      {
        "text": "Imperfectly balanced trees: for each node, the difference between the height of the right and left subtrees takes values in {-1, 0, +1}",
        "isCorrect": true
      },
      {
        "text": "The leaf nodes on levels 1..h-2 of a perfectly balanced tree of height h must have the maximum number of children",
        "isCorrect": false
      }
    ],
    "topic": "sdd_test"
  },
  {
    "id": 80,
    "question": "Which statement about the characteristics of balanced trees is correct?",
    "answers": [
      {
        "text": "All options are correct",
        "isCorrect": true
      },
      {
        "text": "The balance factor is the difference between the height of the right subtree and that of the left",
        "isCorrect": false
      },
      {
        "text": "A binary tree is balanced when all balance factors are {-1, 0, +1}",
        "isCorrect": false
      },
      {
        "text": "The height of a balanced tree is the length of the longest path from the root to one of the terminal nodes",
        "isCorrect": false
      }
    ],
    "topic": "sdd_test"
  },
  {
    "id": 81,
    "question": "Which of the following properties is NOT characteristic of perfectly balanced binary trees?",
    "answers": [
      {
        "text": "Every node on intermediate levels has two children",
        "isCorrect": false
      },
      {
        "text": "The balance factor of each node takes values in {-1, 0, 1}",
        "isCorrect": false
      },
      {
        "text": "All leaf nodes are on the same level",
        "isCorrect": false
      },
      {
        "text": "The difference between the number of nodes of the right and left subtrees is 0",
        "isCorrect": true
      }
    ],
    "topic": "sdd_test"
  },
  {
    "id": 82,
    "question": "If the balance factor is -2:",
    "answers": [
      {
        "text": "imbalance on the left side",
        "isCorrect": true
      },
      {
        "text": "imbalance on the right side",
        "isCorrect": false
      },
      {
        "text": "none of the options",
        "isCorrect": false
      },
      {
        "text": "it is balanced",
        "isCorrect": false
      }
    ],
    "topic": "sdd_test"
  },
  {
    "id": 83,
    "question": "An imbalance on the right side of a tree (computed from left to right) is solved by:",
    "answers": [
      {
        "text": "left rotation",
        "isCorrect": true
      },
      {
        "text": "right rotation",
        "isCorrect": false
      }
    ],
    "topic": "sdd_test"
  },
  {
    "id": 84,
    "question": "Balance must be checked after:",
    "answers": [
      {
        "text": "only after insertion",
        "isCorrect": false
      },
      {
        "text": "once it is balanced, the tree stays balanced",
        "isCorrect": false
      },
      {
        "text": "after every deletion and insertion",
        "isCorrect": true
      },
      {
        "text": "only after deletion",
        "isCorrect": false
      }
    ],
    "topic": "sdd_test"
  },
  {
    "id": 85,
    "question": "The balance factor for an AVL tree can be computed:",
    "answers": [
      {
        "text": "only from left to right",
        "isCorrect": false
      },
      {
        "text": "only from right to left",
        "isCorrect": false
      },
      {
        "text": "from left to right and from right to left",
        "isCorrect": true
      },
      {
        "text": "top-down",
        "isCorrect": false
      }
    ],
    "topic": "sdd_test"
  },
  {
    "id": 86,
    "question": "In the structure of the elements of a balanced tree we find:",
    "answers": [
      {
        "text": "the useful data",
        "isCorrect": false
      },
      {
        "text": "the useful data (the label), node left, node right",
        "isCorrect": false
      },
      {
        "text": "the useful data, node *node;",
        "isCorrect": false
      },
      {
        "text": "the useful data (the label), node *left, node *right",
        "isCorrect": true
      }
    ],
    "topic": "sdd_test"
  },
  {
    "id": 87,
    "question": "The height of a tree is:",
    "answers": [
      {
        "text": "the length of the path from one node to another node",
        "isCorrect": false
      },
      {
        "text": "the length of the path from the root to a node",
        "isCorrect": false
      },
      {
        "text": "the length of the longest path from the root to another node",
        "isCorrect": false
      },
      {
        "text": "the length of the longest path from the root to one of the terminal nodes",
        "isCorrect": true
      }
    ],
    "topic": "sdd_test"
  },
  {
    "id": 88,
    "question": "For BF ∈ {-2, 2}, the node is:",
    "answers": [
      {
        "text": "Balanced",
        "isCorrect": false
      },
      {
        "text": "Right-imbalanced",
        "isCorrect": false
      },
      {
        "text": "Left-imbalanced",
        "isCorrect": false
      },
      {
        "text": "Strongly imbalanced",
        "isCorrect": true
      }
    ],
    "topic": "sdd_test"
  },
  {
    "id": 89,
    "question": "For BF = 0, the node is:",
    "answers": [
      {
        "text": "Right-imbalanced",
        "isCorrect": false
      },
      {
        "text": "Strongly imbalanced",
        "isCorrect": false
      },
      {
        "text": "Balanced",
        "isCorrect": true
      },
      {
        "text": "Left-imbalanced",
        "isCorrect": false
      }
    ],
    "topic": "sdd_test"
  },
  {
    "id": 90,
    "question": "By how many units does the height of the left subtree of a node differ from the height of the right subtree in an AVL tree?",
    "answers": [
      {
        "text": "none",
        "isCorrect": false
      },
      {
        "text": "at least one",
        "isCorrect": false
      },
      {
        "text": "two",
        "isCorrect": false
      },
      {
        "text": "at most one",
        "isCorrect": true
      }
    ],
    "topic": "sdd_test"
  },
  {
    "id": 91,
    "question": "The balance property of AVL trees holds for:",
    "answers": [
      {
        "text": "leaves",
        "isCorrect": false
      },
      {
        "text": "any node",
        "isCorrect": true
      },
      {
        "text": "the largest element of the tree",
        "isCorrect": false
      },
      {
        "text": "the root",
        "isCorrect": false
      }
    ],
    "topic": "sdd_test"
  },
  {
    "id": 92,
    "question": "Rebalancing a binary search tree and preserving the AVL characteristics is done by:",
    "answers": [
      {
        "text": "double right rotation",
        "isCorrect": false
      },
      {
        "text": "All options are correct",
        "isCorrect": true
      },
      {
        "text": "double left rotation",
        "isCorrect": false
      },
      {
        "text": "single left rotation and single right rotation",
        "isCorrect": false
      }
    ],
    "topic": "sdd_test"
  },
  {
    "id": 93,
    "question": "For the sequence 23, 8, 28, 10, 5, 3 (root = 23), on which a binary search tree is built, which statement is wrong?",
    "answers": [
      {
        "text": "the tree is unbalanced",
        "isCorrect": false
      },
      {
        "text": "the height of the right subtree equals the height of the left subtree",
        "isCorrect": true
      },
      {
        "text": "the tree has h = 4",
        "isCorrect": false
      },
      {
        "text": "to balance the tree a right rotation must be performed",
        "isCorrect": false
      }
    ],
    "topic": "sdd_test"
  },
  {
    "id": 94,
    "question": "The balance factor is defined as:",
    "answers": [
      {
        "text": "the difference between the height of the right subtree and the height of the left subtree",
        "isCorrect": true
      },
      {
        "text": "the difference between the length of the left tree and its height",
        "isCorrect": false
      },
      {
        "text": "the sum of the height of the left subtree and the width of the right subtree",
        "isCorrect": false
      },
      {
        "text": "the sum of the height of the right subtree and the height of the left subtree",
        "isCorrect": false
      }
    ],
    "topic": "sdd_test"
  },
  {
    "id": 95,
    "question": "The structure for an AVL tree contains:",
    "answers": [
      {
        "text": "information about the right child and the left child",
        "isCorrect": false
      },
      {
        "text": "information about the right child, the left child, and the content of the nodes",
        "isCorrect": true
      },
      {
        "text": "information about the left child and the content of the node",
        "isCorrect": false
      },
      {
        "text": "none of the above answers",
        "isCorrect": false
      }
    ],
    "topic": "sdd_test"
  },
  {
    "id": 96,
    "question": "Heap trees can be of two kinds:",
    "answers": [
      {
        "text": "none of the options",
        "isCorrect": false
      },
      {
        "text": "complete & incomplete",
        "isCorrect": false
      },
      {
        "text": "min-heap & max-heap",
        "isCorrect": true
      },
      {
        "text": "sorted & unsorted",
        "isCorrect": false
      }
    ],
    "topic": "sdd_test"
  },
  {
    "id": 97,
    "question": "Which statement is wrong?",
    "answers": [
      {
        "text": "A heap structure can be implemented using binary trees, but efficient storage is done using a two-dimensional array",
        "isCorrect": true
      },
      {
        "text": "Building a heap structure starts from a one-dimensional array",
        "isCorrect": false
      },
      {
        "text": "The structure property means that the elements are organized in a complete binary tree",
        "isCorrect": false
      },
      {
        "text": "The ordering property (max-heap): the value of any node, except the root, is less than or equal to the value of its parent",
        "isCorrect": false
      }
    ],
    "topic": "sdd_test"
  },
  {
    "id": 98,
    "question": "Which of the following statements is incorrect regarding a heap structure?",
    "answers": [
      {
        "text": "A min-heap can be transformed into a max-heap just by reversing the ordering relation",
        "isCorrect": false
      },
      {
        "text": "A heap is an ordered and structured binary tree",
        "isCorrect": false
      },
      {
        "text": "The nodes on the last level of a heap structure are filled from right to left",
        "isCorrect": true
      },
      {
        "text": "A heap can be organized as a min-heap or a max-heap",
        "isCorrect": false
      }
    ],
    "topic": "sdd_test"
  },
  {
    "id": 99,
    "question": "What type of sorting can be implemented using the binary heap structure?",
    "answers": [
      {
        "text": "Bubble Sort",
        "isCorrect": false
      },
      {
        "text": "heap sort",
        "isCorrect": true
      },
      {
        "text": "binary search",
        "isCorrect": false
      },
      {
        "text": "quicksort",
        "isCorrect": false
      }
    ],
    "topic": "sdd_test"
  },
  {
    "id": 100,
    "question": "According to the heap property (max-heap), the maximum element of the array is placed at:",
    "answers": [
      {
        "text": "the last parent of the heap",
        "isCorrect": false
      },
      {
        "text": "the last child of the heap",
        "isCorrect": false
      },
      {
        "text": "the root of the heap",
        "isCorrect": true
      },
      {
        "text": "the first child of the heap",
        "isCorrect": false
      }
    ],
    "topic": "sdd_test"
  },
  {
    "id": 101,
    "question": "How can we determine the root of a heap structure?",
    "answers": [
      {
        "text": "it has the largest value or the smallest value",
        "isCorrect": true
      },
      {
        "text": "it is always set to the value one",
        "isCorrect": false
      },
      {
        "text": "the root has no value",
        "isCorrect": false
      },
      {
        "text": "its value is several times larger than the others",
        "isCorrect": false
      }
    ],
    "topic": "sdd_test"
  },
  {
    "id": 102,
    "question": "Among the listed properties, which statement is true about the heap structure?",
    "answers": [
      {
        "text": "none of the above options",
        "isCorrect": false
      },
      {
        "text": "the value of any node is greater than or equal to the value of any of its children",
        "isCorrect": true
      },
      {
        "text": "the heap structure is filled from right to left",
        "isCorrect": false
      },
      {
        "text": "all levels are filled",
        "isCorrect": false
      }
    ],
    "topic": "sdd_test"
  },
  {
    "id": 103,
    "question": "The right child is found at position (0-based indexing):",
    "answers": [
      {
        "text": "n / p, where n is the total number of nodes and p is the parent node",
        "isCorrect": false
      },
      {
        "text": "2*p + 2, where p is the parent node",
        "isCorrect": true
      },
      {
        "text": "2*p + 1, where p is the parent node",
        "isCorrect": false
      },
      {
        "text": "(p-1) / 2, where p is the parent node",
        "isCorrect": false
      }
    ],
    "topic": "sdd_test"
  },
  {
    "id": 104,
    "question": "HeapSort is:",
    "answers": [
      {
        "text": "it transforms a tree into an array",
        "isCorrect": false
      },
      {
        "text": "a function that returns the value of the root node",
        "isCorrect": false
      },
      {
        "text": "an algorithm for sorting the tree",
        "isCorrect": false
      },
      {
        "text": "an algorithm for sorting an array",
        "isCorrect": true
      }
    ],
    "topic": "sdd_test"
  },
  {
    "id": 105,
    "question": "In a MAX-Heap, the element with the highest priority is always at the node:",
    "answers": [
      {
        "text": "The first node in the right subtree",
        "isCorrect": false
      },
      {
        "text": "The root node",
        "isCorrect": true
      },
      {
        "text": "The first node in the left subtree",
        "isCorrect": false
      },
      {
        "text": "The leaf node",
        "isCorrect": false
      }
    ],
    "topic": "sdd_test"
  },
  {
    "id": 106,
    "question": "Regarding a min-heap, it is false that:",
    "answers": [
      {
        "text": "The last level of the heap contains the nodes with the largest values",
        "isCorrect": false
      },
      {
        "text": "The smallest value is on the first level of the heap",
        "isCorrect": false
      },
      {
        "text": "The root of the heap will be the element with the largest value",
        "isCorrect": true
      },
      {
        "text": "The values of the parent nodes are less than or equal to those of the children",
        "isCorrect": false
      }
    ],
    "topic": "sdd_test"
  },
  {
    "id": 107,
    "question": "To traverse a one-dimensional array that stores the nodes of a heap, the formula that CANNOT be used is:",
    "answers": [
      {
        "text": "Right-Child = 2*(position + 1)",
        "isCorrect": false
      },
      {
        "text": "Left-Child = 2*position - 1",
        "isCorrect": true
      },
      {
        "text": "Right-Child = 2*position + 2",
        "isCorrect": false
      },
      {
        "text": "Left-Child = 2*position + 1",
        "isCorrect": false
      }
    ],
    "topic": "sdd_test"
  },
  {
    "id": 108,
    "question": "The heap structure can be used as:",
    "answers": [
      {
        "text": "No correct answer",
        "isCorrect": false
      },
      {
        "text": "A priority queue",
        "isCorrect": true
      },
      {
        "text": "stack",
        "isCorrect": false
      },
      {
        "text": "An array with elements in descending order",
        "isCorrect": false
      }
    ],
    "topic": "sdd_test"
  },
  {
    "id": 109,
    "question": "Which of the following statements is correct? (consider the C code sequence for searching a student in a hash table implemented with the chaining mechanism, using the student's name as the key)\nCode:\n#include <stdio.h>\n#include <malloc.h>\n#include <string.h>\n#include <stdlib.h>\n\nstruct Student {\n    int id;\n    char* nume;\n    float medie;\n};\n\nstruct Nod {\n    struct Student st;\n    struct Nod* next;\n};\n\nint calculPozitie(char* key, int size) {\n    int temp = 0;\n    for (unsigned int i = 0; i < strlen(key); i++)\n        temp += key[i];\n    return (temp % size);\n}\n\nstruct Student cautaHTable(struct Nod** hTab, int size, char* nume_student) {\n    int k = calculPozitie(nume_student, size);\n    struct Student stud;\n    stud.nume = NULL;\n    struct Nod* tmp = hTab[k];\n    while (tmp) {\n        if (!strcmp(tmp->st.nume, nume_student))\n            stud = tmp->st;\n        tmp = tmp->next;\n    }\n    return stud;\n}",
    "answers": [
      {
        "text": "The implementation of the search operation is incorrect because the hash function allows direct access to the list of students that caused a conflict at the same position.",
        "isCorrect": false
      },
      {
        "text": "The implementation of the search operation is incorrect because the hash function generates values placed outside the area allocated for the hash table.",
        "isCorrect": false
      },
      {
        "text": "The implementation of the search operation is incorrect because the hash function cannot be used for a student name.",
        "isCorrect": false
      },
      {
        "text": "The implementation of the search operation is correct because it uses exclusively sequential access to the data stored in the hash table.",
        "isCorrect": false
      },
      {
        "text": "The implementation of the search operation is correct because it uses the hash function followed by the sequential search for the student.",
        "isCorrect": true
      }
    ],
    "topic": "grile1"
  },
  {
    "id": 110,
    "question": "State the result of executing the application above:\nCode:\n#include <stdio.h>\n#include <malloc.h>\n\nint main()\n{\n    int* pc, c, d;\n    pc = (int*)malloc(sizeof(int));\n    pc[0] = -10;\n    c = *pc + 11;\n    d = c + 1;\n    printf(\"c = %d, d = %d, *pc = %d\\n\", c, d, *pc);\n    free(pc);\n    return 0;\n}",
    "answers": [
      {
        "text": "c = 1, d = 2, *pc = -10",
        "isCorrect": true
      },
      {
        "text": "c = 1, d = 1, *pc = -10",
        "isCorrect": false
      },
      {
        "text": "The application produces a compilation error because the variables c and d are not modified correctly with the values computed from the heap memory address stored in the pointer variable pc.",
        "isCorrect": false
      },
      {
        "text": "c = -10, d = -9, *pc = -10",
        "isCorrect": false
      },
      {
        "text": "The application produces a runtime error because not enough heap memory is allocated at the malloc() call.",
        "isCorrect": false
      }
    ],
    "topic": "grile1"
  },
  {
    "id": 111,
    "question": "Which of the following statements are true about the following C source code sequence: (it creates an array of 100 elements for a hash table with chaining)\nCode:\n#include <stdio.h>\n#include <malloc.h>\n#include <string.h>\n#include <stdlib.h>\n#define DIM 100\n\nstruct Student {\n    int id;\n    char* nume;\n    float medie;\n};\n\nstruct Nod {\n    struct Student student;\n    struct Nod* next;\n};\n\nstruct Nod** hTable;\nstruct Student* stud;\n\nhTable = (struct Nod**)malloc(sizeof(struct Nod*) * DIM);\nfor (int i = 0; i < DIM; i++)\n    hTable[i] = NULL;",
    "answers": [
      {
        "text": "The array elements are initialized with the value of a null pointer.",
        "isCorrect": true
      },
      {
        "text": "It initializes an array of 100 elements of type Nod*.",
        "isCorrect": true
      },
      {
        "text": "It allocates and initializes the support structure for a hash table that implements the chaining mechanism for resolving collisions.",
        "isCorrect": true
      },
      {
        "text": "It allocates an array of size 100 elements.",
        "isCorrect": true
      },
      {
        "text": "It initializes an array of 100 elements of type Nod**.",
        "isCorrect": false
      }
    ],
    "topic": "grile1"
  },
  {
    "id": 112,
    "question": "Complete the code to correctly free the space occupied by a dynamically allocated array:\nCode:\nint nrEl = 10;\nint* v = malloc(nrEl * sizeof(int));\nfor (int i = 0; i < nrEl; i++) {\n    v[i] = i;\n}\n_____(v);\nv = _____;",
    "answers": [
      {
        "text": "delete",
        "isCorrect": false
      },
      {
        "text": "clear",
        "isCorrect": false
      },
      {
        "text": "free",
        "isCorrect": true
      },
      {
        "text": "clean",
        "isCorrect": false
      },
      {
        "text": "NULL",
        "isCorrect": true
      }
    ],
    "topic": "grile1"
  },
  {
    "id": 113,
    "question": "Which of the following statements is true? (consider the C code sequence for a hash table implemented with linear probing)\nCode:\n#include <stdio.h>\n#include <malloc.h>\n#include <string.h>\n#include <stdlib.h>\n\n#define ARRAY_SIZE 100\n\nstruct Student {\n    int id;\n    char* nume;\n    float avg;\n};\n\nint insertStudent(struct Student* h, int size, char* studName)\n{\n    char found = 0, i;\n    for (i = 0; i < size && !found; i++)\n    {\n        if ((h[i].nume != 0) && (strcmp(h[i].nume, studName) == 0))\n        {\n            found = 1;\n        }\n    }\n    if (found == 1)\n        return 1;\n    else\n        return -1;\n}\n\nstruct Student* HTable;\nint size = ARRAY_SIZE;\nHTable = (struct Student*)malloc(size * sizeof(struct Student));\nfor (int i = 0; i < size; i++) {\n    HTable[i].nume = NULL;\n}",
    "answers": [
      {
        "text": "The function correctly implements the search operation for the parameter studName if it is a key in the hash table.",
        "isCorrect": true
      },
      {
        "text": "The function incorrectly implements the search operation for the parameter studName if it is not a key in the hash table.",
        "isCorrect": false
      },
      {
        "text": "The parameters of the function insertStudent(struct Student*, int, struct Student) are declared incorrectly relative to how they are used.",
        "isCorrect": false
      },
      {
        "text": "The function correctly implements the search operation for the parameter studName if it is not a key in the hash table.",
        "isCorrect": false
      },
      {
        "text": "The function identifies all Student elements stored in the hash table.",
        "isCorrect": false
      }
    ],
    "topic": "grile1"
  },
  {
    "id": 114,
    "question": "Which function is used to dynamically allocate memory for an array of elements in the C language?",
    "answers": [
      {
        "text": "malloc()",
        "isCorrect": true
      },
      {
        "text": "printf()",
        "isCorrect": false
      },
      {
        "text": "sizeof()",
        "isCorrect": false
      },
      {
        "text": "strlen()",
        "isCorrect": false
      },
      {
        "text": "scanf()",
        "isCorrect": false
      }
    ],
    "topic": "grile1"
  },
  {
    "id": 115,
    "question": "Consider the following C source code sequence for a hash table implemented with linear probing: Which of the following statements is true?\nCode:\n#include <stdio.h>\n#include <malloc.h>\n#include <string.h>\n#include <stdlib.h>\n\n#define ARRAY_SIZE 100\n\nstruct Student {\n  int id;\n  char* nume;\n  float avg;\n};\n\nint functiaStudent(struct Student* h, int size, char* studName)\n{\n  char found = 0, i;\n  for (i = 0; i < size && !found; i++)\n  {\n    if ((h[i].nume != 0) && (strcmp(h[i].nume, studName) == 0))\n    {\n      found = 1;\n    }\n  }\n\n  if (found == 1)\n    return i;\n  else\n    return -1;\n}\n\nstruct Student* HTable;\nint size = ARRAY_SIZE;\nHTable = (struct Student*)malloc(size * sizeof(struct Student));\nfor (int i = 0; i < size; i++) {\n  HTable[i].nume = NULL;\n}",
    "answers": [
      {
        "text": "The function correctly implements the search operation for the parameter studName if it is a key in the hash table.",
        "isCorrect": true
      },
      {
        "text": "The function incorrectly implements the search operation for the parameter studName if it is not a key in the hash table.",
        "isCorrect": false
      },
      {
        "text": "The parameters of the function insertStudent(struct Student*, int, struct Student) are declared incorrectly relative to how they are used.",
        "isCorrect": false
      },
      {
        "text": "The function correctly implements the search operation for the parameter studName if it is not a key in the hash table.",
        "isCorrect": false
      },
      {
        "text": "The function identifies all Student elements stored in the hash table.",
        "isCorrect": false
      }
    ],
    "topic": "grile1"
  },
  {
    "id": 116,
    "question": "In which fields are trees used as applied data structures? (Select one or more.)",
    "answers": [
      {
        "text": "Defining the tree structure of a website",
        "isCorrect": true
      },
      {
        "text": "Organizing files within an operating system",
        "isCorrect": true
      },
      {
        "text": "Org charts or hierarchical structures in companies",
        "isCorrect": true
      },
      {
        "text": "Implementing sequential searches",
        "isCorrect": false
      }
    ],
    "topic": "grile1"
  },
  {
    "id": 117,
    "question": "Consider the following C source code sequence: State the result of executing the application above:\nCode:\n#include <stdio.h>\n#include <malloc.h>\n\nint main()\n{\n  int v[] = {10, 20};\n  int *pv = v;\n\n  printf(\"v[0] = %d, pv[0] = %d\\n\", v[0], pv[0]);\n\n  return 0;\n}",
    "answers": [
      {
        "text": "v[0] = 10, pv[0] = 20",
        "isCorrect": false
      },
      {
        "text": "v[0] = 10, pv(0) = 0",
        "isCorrect": false
      },
      {
        "text": "The application produces a compilation error because the indexing operator [] does not apply to a pointer variable.",
        "isCorrect": false
      },
      {
        "text": "The application produces a compilation error because the address of an array variable cannot be assigned to a pointer variable.",
        "isCorrect": false
      },
      {
        "text": "v[0] = 10, pv[0] = 10",
        "isCorrect": true
      }
    ],
    "topic": "grile1"
  },
  {
    "id": 118,
    "question": "Consider the following C source code sequence regarding searching for a student in a hash table implemented with the chaining mechanism for handling collisions, using the student's name as the key: Which of the following statements is correct?\nCode:\n#include <stdio.h>\n#include <malloc.h>\n#include <string.h>\n#include <stdlib.h>\n\nstruct Student {\n  int id;\n  char* nume;\n  float medie;\n};\n\nstruct Nod {\n  struct Student st;\n  struct Nod* next;\n};\n\nint calculPozitie(char* key, int size) {\n  int temp = 0;\n  for (unsigned int i = 0; i < strlen(key); i++)\n    temp += key[i];\n\n  return (temp % size);\n}\n\nstruct Student cautInTable(struct Nod** hTab, int size, char* nume_student) {\n  int k = calculPozitie(nume_student, size);\n\n  struct Student stud;\n  stud.nume = NULL;\n\n  struct Nod* tmp = hTab[k];\n  while (tmp) {\n\n    if (!strcmp(tmp->st.nume, nume_student))\n      stud = tmp->st;\n\n    tmp = tmp->next;\n  }\n\n  return stud;\n}",
    "answers": [
      {
        "text": "The implementation of the search operation is incorrect because the hash function allows direct access to the list of students that caused a conflict on the search key.",
        "isCorrect": false
      },
      {
        "text": "The implementation of the search operation is incorrect because the hash function generates values placed outside the area allocated for the hash table.",
        "isCorrect": false
      },
      {
        "text": "The implementation of the search operation is incorrect because the hash function cannot be used for a student name.",
        "isCorrect": false
      },
      {
        "text": "The implementation of the search operation is correct because it uses exclusively sequential access to the data stored in the hash table.",
        "isCorrect": false
      },
      {
        "text": "The implementation of the search operation is correct because it uses the hash function followed by the sequential search for the student.",
        "isCorrect": true
      }
    ],
    "topic": "grile1"
  },
  {
    "id": 119,
    "question": "Which of the following statements are true about the following C source code sequence:\nCode:\n#include <stdio.h>\n#include <malloc.h>\n#define DIM 100\n#define SPERS NULL\n\nstruct Student {\n    int id;\n    char* name;\n    float media;\n};\n\nstruct Nod {\n    struct Student s;\n    struct Nod* next;\n};\n\nstruct Nod** stTable;\nstruct Student stKey;\n\nstTable = (struct Nod**)malloc(sizeof(struct Nod*) * DIM);\nfor (int i = 0; i < DIM; i++)\n    stTable[i] = 0;",
    "answers": [
      {
        "text": "The array elements are initialized with the value of a null pointer.",
        "isCorrect": true
      },
      {
        "text": "It initializes an array of 100 elements of type Nod*.",
        "isCorrect": true
      },
      {
        "text": "It allocates and initializes the support structure for a hash table that implements the chaining mechanism for resolving collisions.",
        "isCorrect": true
      },
      {
        "text": "It allocates an array of size 100 elements.",
        "isCorrect": true
      },
      {
        "text": "It initializes an array of 100 elements of type Nod**.",
        "isCorrect": false
      }
    ],
    "topic": "grile1"
  },
  {
    "id": 120,
    "question": "Which of the values below can be the key of the root node after deleting the node with key 55 from the binary search tree whose level representation is 55-33-77-11-44-66-88?",
    "answers": [
      {
        "text": "44",
        "isCorrect": true
      },
      {
        "text": "66",
        "isCorrect": true
      },
      {
        "text": "77",
        "isCorrect": false
      },
      {
        "text": "88",
        "isCorrect": false
      },
      {
        "text": "N/A",
        "isCorrect": false
      }
    ],
    "topic": "grile1"
  },
  {
    "id": 121,
    "question": "Which is the correct statement about the following function?\nCode:\nStudent* functionList(Node** head)\n{\n    Student* student = NULL;\n    if (*head != NULL)\n    {\n        student = (*head)->info;\n        Node* tmp = *head;\n        if ((*head)->next != (*head))\n        {\n            tmp->prev->next = tmp->next;\n            tmp->next->prev = tmp->prev;\n            *head = tmp->next;\n        }\n        else\n            *head = NULL;\n        free(tmp);\n    }\n    return student;\n}",
    "answers": [
      {
        "text": "the function inserts an element at the beginning of a singly linked list",
        "isCorrect": false
      },
      {
        "text": "the function inserts a node at the beginning of a doubly linked list",
        "isCorrect": false
      },
      {
        "text": "the head of the list is passed by value so that it is not updated",
        "isCorrect": false
      },
      {
        "text": "the function returns the useful data held in the head of the list",
        "isCorrect": true
      },
      {
        "text": "it deletes the container corresponding to the first node of the list",
        "isCorrect": true
      }
    ],
    "topic": "grile1"
  },
  {
    "id": 122,
    "question": "What value is printed after executing the code sequence below?\nCode:\nint v[5] = { 1, 2, 3, 4, 5 };\nprintf(\"%d\", v[3]);",
    "answers": [
      {
        "text": "5",
        "isCorrect": false
      },
      {
        "text": "2",
        "isCorrect": false
      },
      {
        "text": "4",
        "isCorrect": true
      },
      {
        "text": "3",
        "isCorrect": false
      },
      {
        "text": "1",
        "isCorrect": false
      }
    ],
    "topic": "grile1"
  },
  {
    "id": 123,
    "question": "Considering the sequence below, which code appends a new node with value 4 at the end of the list:\nCode:\n// Existing list: 3 -> 2 -> 1\nstruct node* current = head;\nwhile (current->next != NULL) {\n    current = current->next;\n}\n// Add code here to append a new node with value 4",
    "answers": [
      {
        "text": "current->info = 4;",
        "isCorrect": false
      },
      {
        "text": "current->next->next = malloc(sizeof(Node)); current->next->next->info = 4;",
        "isCorrect": false
      },
      {
        "text": "current->next = malloc(sizeof(Node)); current->next->info = 4; current->next->next = NULL;",
        "isCorrect": true
      },
      {
        "text": "current = malloc(sizeof(Node)); current->info = 4;",
        "isCorrect": false
      },
      {
        "text": "current->next = malloc(sizeof(Node)); current = current->next; current->info = 4; current->next = NULL;",
        "isCorrect": true
      }
    ],
    "topic": "grile1"
  },
  {
    "id": 124,
    "question": "Given the following sequence, which of the procedural fragments adds a new node at the end of the list?\nCode:\n// Existing list: 9 -> 2 -> 3\nstruct Node* current = head;\nwhile (current->next != NULL) {\n    current = current->next;\n}\n// Add code here to append a new node with value 4",
    "answers": [
      {
        "text": "current->info = 4;",
        "isCorrect": false
      },
      {
        "text": "current->next->next = malloc(sizeof(Node)); current->next->next->info = 4;",
        "isCorrect": false
      },
      {
        "text": "current->next = malloc(sizeof(Node)); current->next->info = 4; current->next->next = NULL;",
        "isCorrect": true
      },
      {
        "text": "current = malloc(sizeof(Node)); current->info = 4;",
        "isCorrect": false
      },
      {
        "text": "current->next = malloc(sizeof(Node)); current = current->next; current->info = 4; current->next = NULL;",
        "isCorrect": true
      }
    ],
    "topic": "grile1"
  },
  {
    "id": 125,
    "question": "Consider the following C source code sequence. State the result of executing the application above:\nCode:\n#include <stdio.h>\n#include <malloc.h>\n\nint main()\n{\n    int v[] = {10, 20};\n    int *pv = v;\n\n    printf(\"v[0] = %d, pv[0] = %d\\n\", v[0], pv[0]);\n\n    return 0;\n}",
    "answers": [
      {
        "text": "v[0] = 10, pv[0] = 20",
        "isCorrect": false
      },
      {
        "text": "v[0] = 10, pv[0] = 0",
        "isCorrect": false
      },
      {
        "text": "The application produces a compilation error because the indexing operator [] does not apply to a pointer variable.",
        "isCorrect": false
      },
      {
        "text": "The application produces a compilation error because the address of an array variable cannot be assigned to a pointer variable.",
        "isCorrect": false
      },
      {
        "text": "v[0] = 10, pv[0] = 10",
        "isCorrect": true
      }
    ],
    "topic": "grile1"
  },
  {
    "id": 126,
    "question": "Complete the code to correctly free the space occupied by a dynamically allocated array:\nCode:\nint nrEl = 10;\nint* v = malloc(nrEl * sizeof(int));\nfor (int i = 0; i < nrEl; i++) {\n    v[i] = i;\n}\n___(v);\nv = ___;",
    "answers": [
      {
        "text": "delete",
        "isCorrect": false
      },
      {
        "text": "clear",
        "isCorrect": false
      },
      {
        "text": "free",
        "isCorrect": true
      },
      {
        "text": "clean",
        "isCorrect": false
      },
      {
        "text": "NULL",
        "isCorrect": true
      }
    ],
    "topic": "grile1"
  },
  {
    "id": 127,
    "question": "Consider the following C source code sequence. State the result of executing the application above:\nCode:\n#include <stdio.h>\n#include <malloc.h>\n\nint main()\n{\n    int* pc, c, d;\n\n    pc = (int*)malloc(sizeof(int));\n    pc[0] = -10;\n    c = *pc + 11;\n    d = c + 1;\n\n    printf(\"c = %d, d = %d, *pc = %d\\n\", c, d, *pc);\n    free(pc);\n    return 0;\n}",
    "answers": [
      {
        "text": "c = 1, d = 2, *pc = -10",
        "isCorrect": true
      },
      {
        "text": "c = 1, d = 1, *pc = -10",
        "isCorrect": false
      },
      {
        "text": "The application produces a compilation error because the variables c and d are not modified correctly with the values computed from the heap memory address stored in the pointer variable.",
        "isCorrect": false
      },
      {
        "text": "c = -10, d = -9, *pc = -10",
        "isCorrect": false
      },
      {
        "text": "The application produces a runtime error because not enough heap memory is allocated at the malloc() call.",
        "isCorrect": false
      }
    ],
    "topic": "grile1"
  },
  {
    "id": 128,
    "question": "Which of the following are cases where a right-left rotation is used in an AVL tree? (Select one or more.)",
    "answers": [
      {
        "text": "Left imbalance with a right child",
        "isCorrect": false
      },
      {
        "text": "The root has balance factor -2 and the left child +1",
        "isCorrect": false
      },
      {
        "text": "The balance factor is 0",
        "isCorrect": false
      },
      {
        "text": "The root has balance factor +2 and the right child -1",
        "isCorrect": true
      }
    ],
    "topic": "grile2"
  },
  {
    "id": 129,
    "question": "Which of the following statements is correct?\nCode:\n#include <stdio.h>\n#include <malloc.h>\n#include <string.h>\n#include <stdlib.h>\n\nstruct Student {\n    int id;\n    char* nume;\n    float medie;\n};\n\nstruct Nod {\n    struct Student st;\n    struct Nod* next;\n};\n\nint calculPozitie(char* key, int size) {\n    int temp = 0;\n    for (unsigned int i = 0; i < strlen(key); i++)\n        temp += key[i];\n    return (temp % size);\n}\n\nstruct Student cautaHTable(struct Nod** hTab, int size, char* nume_student) {\n    int k = calculPozitie(nume_student, size);\n    struct Student stud;\n    stud.nume = NULL;\n    struct Nod* tmp = hTab[k];\n    while (tmp) {\n        if (!strcmp(tmp->st.nume, nume_student))\n            stud = tmp->st;\n        tmp = tmp->next;\n    }\n    return stud;\n}",
    "answers": [
      {
        "text": "The implementation of the search operation is incorrect because the hash function allows direct access to the list of students that caused a conflict at the same position.",
        "isCorrect": false
      },
      {
        "text": "The implementation of the search operation is incorrect because the hash function generates values placed outside the area allocated for the hash table.",
        "isCorrect": false
      },
      {
        "text": "The implementation of the search operation is incorrect because the hash function cannot be used for a student name.",
        "isCorrect": false
      },
      {
        "text": "The implementation of the search operation is correct because it uses exclusively sequential access to the data stored in the hash table.",
        "isCorrect": false
      },
      {
        "text": "The implementation of the search operation is correct because it uses the hash function followed by the sequential search for the student.",
        "isCorrect": true
      }
    ],
    "topic": "grile2"
  },
  {
    "id": 130,
    "question": "Complete the code to correctly free the space occupied by a dynamically allocated array\nCode:\nint nrEl = 10; int* v = malloc(nrEl * sizeof(int)); for (int i = 0; i < nrEl; i++) { v[i] = i; } ___(v); v = ___;",
    "answers": [
      {
        "text": "delete",
        "isCorrect": false
      },
      {
        "text": "clear",
        "isCorrect": false
      },
      {
        "text": "free",
        "isCorrect": true
      },
      {
        "text": "clean",
        "isCorrect": false
      },
      {
        "text": "NULL",
        "isCorrect": true
      },
      {
        "text": "malloc(nrEl)",
        "isCorrect": false
      }
    ],
    "topic": "grile2"
  },
  {
    "id": 131,
    "question": "Which of the following statements is true?\nCode:\n#include <stdio.h>\n#include <malloc.h>\n#include <string.h>\n#include <stdlib.h>\n\n#define ARRAY_SIZE 100\n\nstruct Student {\n  int id;\n  char* nume;\n  float avg;\n};\n\nint functiaStudent(struct Student* h, int size, char* studName)\n{\n  char found = 0, i;\n  for (i = 0; i < size && !found; i++)\n  {\n    if ((h[i].nume != 0) && (strcmp(h[i].nume, studName) == 0))\n    {\n      found = 1;\n    }\n  }\n\n  if (found == 1)\n    return i;\n  else\n    return -1;\n}\n\nstruct Student* HTable;\nint size = ARRAY_SIZE;\nHTable = (struct Student*)malloc(size * sizeof(struct Student));\nfor (int i = 0; i < size; i++) {\n  HTable[i].nume = NULL;\n}",
    "answers": [
      {
        "text": "The function correctly implements the search operation for the parameter studName if it is a key in the hash table.",
        "isCorrect": true
      },
      {
        "text": "The function incorrectly implements the search operation for the parameter studName if it is not a key in the hash table.",
        "isCorrect": false
      },
      {
        "text": "The parameters of the function insertStudent(struct Student*, int, struct Student) are declared incorrectly relative to how they are used.",
        "isCorrect": false
      },
      {
        "text": "The function correctly implements the search operation for the parameter studName if it is not a key in the hash table.",
        "isCorrect": false
      },
      {
        "text": "The function identifies all Student elements stored in the hash table.",
        "isCorrect": false
      }
    ],
    "topic": "grile2"
  },
  {
    "id": 132,
    "question": "What types of rotations are applied to rebalance an AVL tree? (Select one or more.)",
    "answers": [
      {
        "text": "Left-right rotation",
        "isCorrect": true
      },
      {
        "text": "Left rotation",
        "isCorrect": true
      },
      {
        "text": "Right-left rotation",
        "isCorrect": true
      },
      {
        "text": "Right rotation",
        "isCorrect": true
      }
    ],
    "topic": "grile2"
  },
  {
    "id": 133,
    "question": "Given the following sequence, which of the presented answers adds a new node with value 4 at the end of the list:\nCode:\n// Existing list: 1 -> 2 -> 3\nstruct Node* current = head;\nwhile (current->next != NULL) {\n    current = current->next;\n}\n// Add code here to append a new node with value 4",
    "answers": [
      {
        "text": "current->info = 4;",
        "isCorrect": false
      },
      {
        "text": "current->next->next = malloc(sizeof(Node)); current->next->next->info = 4;",
        "isCorrect": false
      },
      {
        "text": "current->next = malloc(sizeof(Node)); current->next->info = 4; current->next->next = NULL;",
        "isCorrect": true
      },
      {
        "text": "current = malloc(sizeof(Node)); current->info = 4;",
        "isCorrect": false
      },
      {
        "text": "current->next = malloc(sizeof(Node)); current = current->next; current->info = 4; current->next = NULL;",
        "isCorrect": true
      }
    ],
    "topic": "grile2"
  },
  {
    "id": 134,
    "question": "What is the role of the hash function in a hash table?",
    "answers": [
      {
        "text": "To compress the data stored in the table.",
        "isCorrect": false
      },
      {
        "text": "To encrypt the data stored in the table.",
        "isCorrect": false
      },
      {
        "text": "To convert the data stored in the table into numeric values.",
        "isCorrect": false
      },
      {
        "text": "To map an input value to a position in the table.",
        "isCorrect": true
      },
      {
        "text": "To remove duplicate data stored in the table.",
        "isCorrect": false
      }
    ],
    "topic": "grile2"
  },
  {
    "id": 135,
    "question": "When implementing a hash table with separate chaining, which statement is true?",
    "answers": [
      {
        "text": "Each key is stored directly at the index computed by the hash function.",
        "isCorrect": false
      },
      {
        "text": "Collisions are resolved by probing the next available slot in the array.",
        "isCorrect": false
      },
      {
        "text": "The hash table can be implemented without an array, using only linked lists.",
        "isCorrect": false
      },
      {
        "text": "Each array slot contains a linked list of all keys that hash to that slot.",
        "isCorrect": true
      }
    ],
    "topic": "grile2"
  },
  {
    "id": 136,
    "question": "Which of the following best describes an AVL tree?",
    "answers": [
      {
        "text": "A binary search tree where the height of left and right subtrees of any node differs by at most 1.",
        "isCorrect": true
      },
      {
        "text": "A binary tree where every level is completely filled except possibly the last.",
        "isCorrect": false
      },
      {
        "text": "A tree where the depth of the left subtree is always greater than the right subtree.",
        "isCorrect": false
      },
      {
        "text": "A self-organizing search tree that uses splay operations on every access.",
        "isCorrect": false
      },
      {
        "text": "A binary tree where the in-order traversal yields a sorted sequence.",
        "isCorrect": false
      }
    ],
    "topic": "grile2"
  },
  {
    "id": 137,
    "question": "Which of the following is true about chaining in hash tables?",
    "answers": [
      {
        "text": "Chaining cannot handle more than 2 collisions per slot.",
        "isCorrect": false
      },
      {
        "text": "Chaining uses an array of linked lists to handle collisions.",
        "isCorrect": true
      },
      {
        "text": "Chaining replaces the array with a single linked list.",
        "isCorrect": false
      },
      {
        "text": "Chaining only works for integer keys.",
        "isCorrect": false
      }
    ],
    "topic": "grile2"
  },
  {
    "id": 138,
    "question": "In an AVL tree, what condition triggers a rebalancing operation?",
    "answers": [
      {
        "text": "The height of the tree exceeds log2(n).",
        "isCorrect": false
      },
      {
        "text": "A node's left and right subtree heights differ by more than 1.",
        "isCorrect": true
      },
      {
        "text": "The tree contains duplicate values.",
        "isCorrect": false
      },
      {
        "text": "The in-order traversal does not produce a sorted sequence.",
        "isCorrect": false
      },
      {
        "text": "The depth of a leaf is exactly 1.",
        "isCorrect": false
      }
    ],
    "topic": "grile2"
  },
  {
    "id": 139,
    "question": "What happens during a right rotation in an AVL tree?",
    "answers": [
      {
        "text": "The left child becomes the new root, and the previous root becomes its right child.",
        "isCorrect": true
      },
      {
        "text": "The right child becomes the new root, and the previous root becomes its left child.",
        "isCorrect": false
      },
      {
        "text": "Both children of the unbalanced node are swapped.",
        "isCorrect": false
      },
      {
        "text": "All nodes in the subtree are shifted one level down.",
        "isCorrect": false
      },
      {
        "text": "The root pointer is updated to point to the right subtree.",
        "isCorrect": false
      }
    ],
    "topic": "grile2"
  },
  {
    "id": 140,
    "question": "What is the worst-case time complexity of searching in a hash table with chaining?",
    "answers": [
      {
        "text": "O(log n)",
        "isCorrect": false
      },
      {
        "text": "O(1)",
        "isCorrect": false
      },
      {
        "text": "O(n)",
        "isCorrect": true
      },
      {
        "text": "O(n log n)",
        "isCorrect": false
      }
    ],
    "topic": "grile2"
  },
  {
    "id": 141,
    "question": "Which property must a hash function satisfy to be considered good?",
    "answers": [
      {
        "text": "It must produce a unique value for every input.",
        "isCorrect": false
      },
      {
        "text": "It must always map distinct keys to the same value.",
        "isCorrect": false
      },
      {
        "text": "It must be deterministic and distribute keys uniformly across the table.",
        "isCorrect": true
      },
      {
        "text": "It must be a one-way function.",
        "isCorrect": false
      },
      {
        "text": "It must be reversible for all inputs.",
        "isCorrect": false
      }
    ],
    "topic": "grile2"
  },
  {
    "id": 142,
    "question": "What does the load factor of a hash table measure?",
    "answers": [
      {
        "text": "The ratio of empty slots to occupied slots.",
        "isCorrect": false
      },
      {
        "text": "The ratio of keys to the number of slots in the table.",
        "isCorrect": true
      },
      {
        "text": "The total memory used by the table in bytes.",
        "isCorrect": false
      },
      {
        "text": "The maximum number of collisions possible.",
        "isCorrect": false
      }
    ],
    "topic": "grile2"
  },
  {
    "id": 143,
    "question": "Which of the following operations is NOT supported by a standard binary search tree in O(log n) time when balanced?",
    "answers": [
      {
        "text": "Insertion",
        "isCorrect": false
      },
      {
        "text": "Search",
        "isCorrect": false
      },
      {
        "text": "Deletion",
        "isCorrect": false
      },
      {
        "text": "Finding the minimum element in O(1) time without any pointer modifications.",
        "isCorrect": true
      }
    ],
    "topic": "grile2"
  },
  {
    "id": 144,
    "question": "State which of the following problems can be solved by using a balanced binary search tree (AVL):",
    "answers": [
      {
        "text": "Sorting a data set in O(n log n) with a guarantee on the upper bound.",
        "isCorrect": true
      },
      {
        "text": "Fast searching for an element in a dynamic data set with a guarantee on the upper bound.",
        "isCorrect": true
      },
      {
        "text": "Storing data in a manner that allows O(log n) search only if the data set is static.",
        "isCorrect": false
      },
      {
        "text": "Searching for an element in a dynamic data set without any guarantee on the upper bound of the search time.",
        "isCorrect": false
      }
    ],
    "topic": "grile2"
  },
  {
    "id": 145,
    "question": "State which of the following C sequences performs the deletion of an arbitrary node from a singly linked list:",
    "answers": [
      {
        "text": "while (current->next != NULL) { free(current); current = current->next; }",
        "isCorrect": false
      },
      {
        "text": "if (current->next == NULL) { free(current); } else { prev->next = current->next; free(current); }",
        "isCorrect": false
      },
      {
        "text": "prev->next = current->next; current->next = NULL;",
        "isCorrect": false
      },
      {
        "text": "if (prev == NULL) { head = current->next; } else { prev->next = current->next; } free(current);",
        "isCorrect": true
      },
      {
        "text": "head = current->next; free(current);",
        "isCorrect": false
      }
    ],
    "topic": "grile2"
  },
  {
    "id": 146,
    "question": "What is the complexity of the insertion operation in a singly linked list when the reference to the predecessor node is known?",
    "answers": [
      {
        "text": "O(n)",
        "isCorrect": false
      },
      {
        "text": "O(log n)",
        "isCorrect": false
      },
      {
        "text": "O(1)",
        "isCorrect": true
      },
      {
        "text": "O(n log n)",
        "isCorrect": false
      }
    ],
    "topic": "grile2"
  },
  {
    "id": 147,
    "question": "Which of the following statements is true about dynamically allocated arrays in the C language?",
    "answers": [
      {
        "text": "A dynamically allocated array is allocated on the memory stack.",
        "isCorrect": false
      },
      {
        "text": "The memory for a dynamically allocated array is allocated in the data segment.",
        "isCorrect": false
      },
      {
        "text": "The memory for a dynamically allocated array is freed automatically when leaving the code block in which it was allocated.",
        "isCorrect": false
      },
      {
        "text": "The memory for a dynamically allocated array is allocated in the heap memory area and freed by calling the free() function.",
        "isCorrect": true
      }
    ],
    "topic": "grile2"
  },
  {
    "id": 148,
    "question": "Which of the following are characteristics of a balanced binary search tree (AVL)? (Select one or more.)",
    "answers": [
      {
        "text": "The difference between the heights of the left and right subtrees of any node is at most 1.",
        "isCorrect": true
      },
      {
        "text": "Inserting a node requires rebalancing operations to preserve the AVL tree property.",
        "isCorrect": true
      },
      {
        "text": "All leaf nodes are placed on the same level.",
        "isCorrect": false
      },
      {
        "text": "The height of the tree is always O(n).",
        "isCorrect": false
      }
    ],
    "topic": "grile2"
  },
  {
    "id": 149,
    "question": "Which of the following statements are true about heap memory in the C language? (Select one or more.)",
    "answers": [
      {
        "text": "Heap memory is a memory area that can be managed manually by the programmer.",
        "isCorrect": true
      },
      {
        "text": "Heap memory is managed by the programmer through the functions malloc(), calloc(), realloc() and free().",
        "isCorrect": true
      },
      {
        "text": "Heap memory is freed automatically when the function in which it was allocated ends.",
        "isCorrect": false
      },
      {
        "text": "Heap memory is a memory area with a fixed size set at program compilation time.",
        "isCorrect": false
      }
    ],
    "topic": "grile2"
  },
  {
    "id": 150,
    "question": "What is the worst-case complexity of the search operation in a singly linked list?",
    "answers": [
      {
        "text": "O(log n)",
        "isCorrect": false
      },
      {
        "text": "O(n)",
        "isCorrect": true
      },
      {
        "text": "O(1)",
        "isCorrect": false
      },
      {
        "text": "O(n log n)",
        "isCorrect": false
      }
    ],
    "topic": "grile2"
  },
  {
    "id": 151,
    "question": "State which of the following problems can be solved by using a hash table:",
    "answers": [
      {
        "text": "Storing data in a manner that allows O(log n) search only if the data set is static.",
        "isCorrect": false
      },
      {
        "text": "Fast searching for an element in a dynamic data set with a guarantee on the upper bound.",
        "isCorrect": false
      },
      {
        "text": "Sorting data in a manner that requires O(n log n) with a guarantee on the upper bound.",
        "isCorrect": false
      },
      {
        "text": "Searching for an element in a dynamic data set without any guarantee on the upper bound of the search time.",
        "isCorrect": true
      }
    ],
    "topic": "grile2"
  },
  {
    "id": 152,
    "question": "Which of the following statements are true about a binary search tree (BST) structure? (Select one or more.)",
    "answers": [
      {
        "text": "A BST is a linear structure.",
        "isCorrect": false
      },
      {
        "text": "A BST is a dynamic structure in the sense that nodes can be added and/or removed at any time without knowing their number in advance.",
        "isCorrect": true
      },
      {
        "text": "A BST is a structure whose elements are referenced by sequential access.",
        "isCorrect": false
      },
      {
        "text": "A BST is a structure whose elements are referenced by direct access.",
        "isCorrect": false
      }
    ],
    "topic": "grile2"
  },
  {
    "id": 153,
    "question": "Which of the following statements is true about pointers in the C language?",
    "answers": [
      {
        "text": "Pointers can point to any data type.",
        "isCorrect": true
      },
      {
        "text": "Pointers are always allocated on the memory stack.",
        "isCorrect": false
      },
      {
        "text": "Pointers cannot be deallocated.",
        "isCorrect": false
      },
      {
        "text": "Pointers cannot be compared with the NULL constant.",
        "isCorrect": false
      }
    ],
    "topic": "grile2"
  },
  {
    "id": 154,
    "question": "What is the complexity of the insertion operation in a doubly linked list when the reference to the predecessor node is known?",
    "answers": [
      {
        "text": "O(n)",
        "isCorrect": false
      },
      {
        "text": "O(log n)",
        "isCorrect": false
      },
      {
        "text": "O(1)",
        "isCorrect": true
      },
      {
        "text": "O(n log n)",
        "isCorrect": false
      }
    ],
    "topic": "grile2"
  },
  {
    "id": 155,
    "question": "Which of the following statements is true about the NULL pointer in the C language?",
    "answers": [
      {
        "text": "The NULL pointer is a valid pointer that points to the memory address 0xFFFFFFFF.",
        "isCorrect": false
      },
      {
        "text": "The NULL pointer is a special pointer that indicates that the pointer does not point to any valid memory address.",
        "isCorrect": true
      },
      {
        "text": "The NULL pointer is used to access heap memory.",
        "isCorrect": false
      },
      {
        "text": "The NULL pointer is always allocated on the memory stack.",
        "isCorrect": false
      }
    ],
    "topic": "grile2"
  },
  {
    "id": 156,
    "question": "State which of the following C sequences performs the traversal of a singly linked list:",
    "answers": [
      {
        "text": "while (head != NULL) { printf(\"%d \", head->data); head = head->next; }",
        "isCorrect": true
      },
      {
        "text": "printf(\"%d \", head->data);",
        "isCorrect": false
      },
      {
        "text": "for (int i = 0; i < n; i++) { printf(\"%d \", arr[i]); }",
        "isCorrect": false
      },
      {
        "text": "head = head->next;",
        "isCorrect": false
      }
    ],
    "topic": "grile2"
  },
  {
    "id": 157,
    "question": "Which of the following statements are true about a balanced binary search tree (AVL)? (Select one or more.)",
    "answers": [
      {
        "text": "An AVL tree is a binary search tree in which, for any node, the difference between the heights of the left and right subtrees is at most 1.",
        "isCorrect": true
      },
      {
        "text": "Inserting a node into an AVL tree requires rebalancing operations to preserve the AVL tree property.",
        "isCorrect": true
      },
      {
        "text": "An AVL tree allows search, insertion, and deletion in O(log n) time in the worst case.",
        "isCorrect": true
      },
      {
        "text": "An AVL tree is always complete (all levels are full except possibly the last level).",
        "isCorrect": false
      }
    ],
    "topic": "grile2"
  },
  {
    "id": 158,
    "question": "What value is printed after running the adjacent code sequence?\nCode:\nint v[5] = { 1, 2, 3, 4, 5 };\nprintf(\"%d\", v[3]);",
    "answers": [
      {
        "text": "5",
        "isCorrect": false
      },
      {
        "text": "2",
        "isCorrect": false
      },
      {
        "text": "3",
        "isCorrect": false
      },
      {
        "text": "4",
        "isCorrect": true
      },
      {
        "text": "1",
        "isCorrect": false
      }
    ],
    "topic": "grile4"
  },
  {
    "id": 159,
    "question": "Select all correct Heap operations with O(log n) complexity:",
    "answers": [
      {
        "text": "Inserting an element",
        "isCorrect": true
      },
      {
        "text": "Traversing the entire heap",
        "isCorrect": false
      },
      {
        "text": "Finding a random element",
        "isCorrect": false
      },
      {
        "text": "Accessing the root element directly",
        "isCorrect": false
      },
      {
        "text": "Deleting the root element",
        "isCorrect": true
      }
    ],
    "topic": "fromForms"
  },
  {
    "id": 160,
    "question": "If a node in a heap is at position \"i\", its left child is typically found at position:",
    "answers": [
      {
        "text": "2i - 1",
        "isCorrect": false
      },
      {
        "text": "i/2",
        "isCorrect": false
      },
      {
        "text": "i - 1",
        "isCorrect": false
      },
      {
        "text": "2i + 2",
        "isCorrect": false
      },
      {
        "text": "2i + 1",
        "isCorrect": true
      }
    ],
    "topic": "fromForms"
  },
  {
    "id": 161,
    "question": "Advantages of linked lists over heaps include:",
    "answers": [
      {
        "text": "Faster random access",
        "isCorrect": false
      },
      {
        "text": "Highest efficiency in sorting",
        "isCorrect": false
      },
      {
        "text": "Able to preserve the order of the elements",
        "isCorrect": true
      },
      {
        "text": "Direct access to min / max element",
        "isCorrect": false
      },
      {
        "text": "Easier insertion/deletion operations at known positions",
        "isCorrect": true
      }
    ],
    "topic": "fromForms"
  },
  {
    "id": 162,
    "question": "Which data structure allows traversing in both forward and backward directions easily?",
    "answers": [
      {
        "text": "Stacks",
        "isCorrect": false
      },
      {
        "text": "Doubly linked list",
        "isCorrect": true
      },
      {
        "text": "Queues",
        "isCorrect": false
      },
      {
        "text": "Circular linked list",
        "isCorrect": false
      },
      {
        "text": "Simple linked list",
        "isCorrect": false
      }
    ],
    "topic": "fromForms"
  },
  {
    "id": 163,
    "question": "Which is a correct description of a heap implementation:",
    "answers": [
      {
        "text": "node processing based on the last updated element",
        "isCorrect": false
      },
      {
        "text": "node processing based on the new element",
        "isCorrect": false
      },
      {
        "text": "node processing based on the first inserted element",
        "isCorrect": false
      },
      {
        "text": "node processing based on the priority of the element",
        "isCorrect": true
      },
      {
        "text": "node processing based on the oldest element",
        "isCorrect": false
      }
    ],
    "topic": "fromForms"
  },
  {
    "id": 164,
    "question": "Operations on linked lists with O(1) complexity (assuming direct node reference):",
    "answers": [
      {
        "text": "Node insertion at known position",
        "isCorrect": true
      },
      {
        "text": "Node deletion at known position",
        "isCorrect": true
      },
      {
        "text": "Sorting the list",
        "isCorrect": false
      },
      {
        "text": "Node search",
        "isCorrect": false
      },
      {
        "text": "Traversing the entire list",
        "isCorrect": false
      }
    ],
    "topic": "fromForms"
  },
  {
    "id": 165,
    "question": "Deleting a node from a singly linked list, given the previous node, typically has complexity:",
    "answers": [
      {
        "text": "O(n²)",
        "isCorrect": false
      },
      {
        "text": "O(n log n)",
        "isCorrect": false
      },
      {
        "text": "O(n)",
        "isCorrect": false
      },
      {
        "text": "O(1)",
        "isCorrect": true
      },
      {
        "text": "O(log n)",
        "isCorrect": false
      }
    ],
    "topic": "fromForms"
  },
  {
    "id": 166,
    "question": "Which linked list variant doesn't have any node pointing to NULL?",
    "answers": [
      {
        "text": "Doubly non-circular linked list",
        "isCorrect": false
      },
      {
        "text": "Circular linked list",
        "isCorrect": true
      },
      {
        "text": "Singly non-circular linked list",
        "isCorrect": false
      },
      {
        "text": "Stack implemented as linked list",
        "isCorrect": false
      },
      {
        "text": "Simple queue",
        "isCorrect": false
      }
    ],
    "topic": "fromForms"
  },
  {
    "id": 167,
    "question": "Select the true statements for linked lists and static arrays.",
    "answers": [
      {
        "text": "List nodes are allocated at random addresses in the HEAP memory",
        "isCorrect": true
      },
      {
        "text": "Static arrays have the memory allocated at runtime",
        "isCorrect": false
      },
      {
        "text": "Accessing element i in a list is a O(1) complexity time operation",
        "isCorrect": false
      },
      {
        "text": "Memory size for static arrays is limited only by the HEAP size",
        "isCorrect": false
      },
      {
        "text": "Lookup operation in an array is a O(1) complexity time operation",
        "isCorrect": true
      }
    ],
    "topic": "fromForms"
  },
  {
    "id": 168,
    "question": "Removing the maximum element from a max-heap typically has complexity:",
    "answers": [
      {
        "text": "O(n log n)",
        "isCorrect": false
      },
      {
        "text": "O(1)",
        "isCorrect": false
      },
      {
        "text": "O(n)",
        "isCorrect": false
      },
      {
        "text": "O(log n)",
        "isCorrect": true
      },
      {
        "text": "O(n²)",
        "isCorrect": false
      }
    ],
    "topic": "fromForms"
  },
  {
    "id": 169,
    "question": "True statements about heaps:",
    "answers": [
      {
        "text": "Allow fast random element access",
        "isCorrect": false
      },
      {
        "text": "Insertion has O(log n) complexity",
        "isCorrect": true
      },
      {
        "text": "Always sorted completely",
        "isCorrect": false
      },
      {
        "text": "Efficiently implemented with arrays",
        "isCorrect": true
      },
      {
        "text": "Can be either max-heap or min-heap",
        "isCorrect": true
      }
    ],
    "topic": "fromForms"
  },
  {
    "id": 170,
    "question": "A binary heap is considered a:",
    "answers": [
      {
        "text": "Completely unordered structure",
        "isCorrect": false
      },
      {
        "text": "Unstructured set of elements",
        "isCorrect": false
      },
      {
        "text": "Circular structure",
        "isCorrect": false
      },
      {
        "text": "Fully sorted structure",
        "isCorrect": false
      },
      {
        "text": "Partially ordered structure",
        "isCorrect": true
      }
    ],
    "topic": "fromForms"
  },
  {
    "id": 171,
    "question": "Circular doubly linked list provides easy traversal in:",
    "answers": [
      {
        "text": "Forward direction only",
        "isCorrect": false
      },
      {
        "text": "Neither direction effectively",
        "isCorrect": false
      },
      {
        "text": "Backward direction only",
        "isCorrect": false
      },
      {
        "text": "Both forward and backward directions indefinitely",
        "isCorrect": true
      },
      {
        "text": "Only in random directions",
        "isCorrect": false
      }
    ],
    "topic": "fromForms"
  },
  {
    "id": 172,
    "question": "Properties of binary heaps include:",
    "answers": [
      {
        "text": "Always implemented via linked list",
        "isCorrect": false
      },
      {
        "text": "Random access efficiency",
        "isCorrect": false
      },
      {
        "text": "Complete binary tree structure",
        "isCorrect": true
      },
      {
        "text": "Heap property for all nodes",
        "isCorrect": true
      },
      {
        "text": "Nodes fully sorted",
        "isCorrect": false
      }
    ],
    "topic": "fromForms"
  },
  {
    "id": 173,
    "question": "Suitable for heap usage:",
    "answers": [
      {
        "text": "Heap sort",
        "isCorrect": true
      },
      {
        "text": "Priority queue",
        "isCorrect": true
      },
      {
        "text": "Maintaining dynamic min/max",
        "isCorrect": true
      },
      {
        "text": "Scheduling applications based on priority",
        "isCorrect": true
      },
      {
        "text": "Direct indexing of arbitrary elements",
        "isCorrect": false
      }
    ],
    "topic": "fromForms"
  },
  {
    "id": 174,
    "question": "Benefits of doubly linked lists compared to singly linked lists include:",
    "answers": [
      {
        "text": "Fixed memory allocation",
        "isCorrect": false
      },
      {
        "text": "Easier node deletion when the node pointer is provided",
        "isCorrect": true
      },
      {
        "text": "Less memory usage",
        "isCorrect": false
      },
      {
        "text": "Easier random access",
        "isCorrect": false
      },
      {
        "text": "Efficient backward traversal",
        "isCorrect": true
      }
    ],
    "topic": "fromForms"
  },
  {
    "id": 175,
    "question": "Main disadvantage of doubly linked lists:",
    "answers": [
      {
        "text": "Unpredictable node addresses",
        "isCorrect": false
      },
      {
        "text": "Increased memory overhead",
        "isCorrect": true
      },
      {
        "text": "Difficult random access",
        "isCorrect": false
      },
      {
        "text": "Difficult traversal",
        "isCorrect": false
      },
      {
        "text": "Slow insertion",
        "isCorrect": false
      }
    ],
    "topic": "fromForms"
  },
  {
    "id": 176,
    "question": "Primary use of a min-heap:",
    "answers": [
      {
        "text": "Linked list operations",
        "isCorrect": false
      },
      {
        "text": "Fast random search",
        "isCorrect": false
      },
      {
        "text": "Rapid traversal",
        "isCorrect": false
      },
      {
        "text": "Accessing smallest element quickly",
        "isCorrect": true
      },
      {
        "text": "Accessing largest element quickly",
        "isCorrect": false
      }
    ],
    "topic": "fromForms"
  },
  {
    "id": 177,
    "question": "After inserting a new element in a heap, the structure:",
    "answers": [
      {
        "text": "Maintains heap property",
        "isCorrect": true
      },
      {
        "text": "Becomes completely unstructured",
        "isCorrect": false
      },
      {
        "text": "Is unchanged",
        "isCorrect": false
      },
      {
        "text": "Randomly rearranges elements",
        "isCorrect": false
      },
      {
        "text": "Becomes fully sorted",
        "isCorrect": false
      }
    ],
    "topic": "fromForms"
  },
  {
    "id": 178,
    "question": "What is the result of executing the following code?",
    "answers": [
      {
        "text": "c = 1, d = 2, *pc = -10",
        "isCorrect": true
      },
      {
        "text": "c = 1, d = 1, *pc = -10",
        "isCorrect": false
      },
      {
        "text": "c = -10, d = 0, *pc = 1",
        "isCorrect": false
      },
      {
        "text": "Application causes runtime error",
        "isCorrect": false
      },
      {
        "text": "Application causes malloc() failure",
        "isCorrect": false
      }
    ],
    "images": [
      {
        "src": "assets/fromForms/q21_01.png",
        "alt": "Question 21 image 1"
      }
    ],
    "topic": "fromForms"
  },
  {
    "id": 179,
    "question": "If an array is declared as char mesaj[10], what is the valid index for the last element of the array?",
    "answers": [
      {
        "text": "9",
        "isCorrect": true
      },
      {
        "text": "last",
        "isCorrect": false
      },
      {
        "text": "mesaj + 1",
        "isCorrect": false
      },
      {
        "text": "mesaj - 1",
        "isCorrect": false
      },
      {
        "text": "10",
        "isCorrect": false
      }
    ],
    "topic": "fromForms"
  },
  {
    "id": 180,
    "question": "Which function is used to dynamically allocate memory for a vector in C?",
    "answers": [
      {
        "text": "malloc()",
        "isCorrect": true
      },
      {
        "text": "printf()",
        "isCorrect": false
      },
      {
        "text": "sizeof()",
        "isCorrect": false
      },
      {
        "text": "strlen()",
        "isCorrect": false
      },
      {
        "text": "scanf()",
        "isCorrect": false
      }
    ],
    "topic": "fromForms"
  },
  {
    "id": 181,
    "question": "Identify the problem in the code: int* p; *p = 10;",
    "answers": [
      {
        "text": "Variable p is in read-only segment",
        "isCorrect": false
      },
      {
        "text": "Pointer is constant",
        "isCorrect": false
      },
      {
        "text": "Memory not allocated before use",
        "isCorrect": true
      },
      {
        "text": "Variable p contains null address",
        "isCorrect": false
      },
      {
        "text": "Cannot assign value 10",
        "isCorrect": false
      }
    ],
    "topic": "fromForms"
  },
  {
    "id": 182,
    "question": "Which data structure is used to implement the chaining mechanism in a hash table?",
    "answers": [
      {
        "text": "Tree structure",
        "isCorrect": false
      },
      {
        "text": "Heap structure",
        "isCorrect": false
      },
      {
        "text": "Matrix",
        "isCorrect": false
      },
      {
        "text": "Singly linked list",
        "isCorrect": true
      },
      {
        "text": "Vector",
        "isCorrect": false
      }
    ],
    "topic": "fromForms"
  },
  {
    "id": 183,
    "question": "What types of rotations are used for AVL tree rebalancing?",
    "answers": [
      {
        "text": "Left-right rotation",
        "isCorrect": true
      },
      {
        "text": "Single right rotation",
        "isCorrect": true
      },
      {
        "text": "Right-left rotation",
        "isCorrect": true
      },
      {
        "text": "Single left rotation",
        "isCorrect": true
      }
    ],
    "topic": "fromForms"
  },
  {
    "id": 184,
    "question": "In which domains are trees used as applied data structures?",
    "answers": [
      {
        "text": "Defining a website’s tree structure",
        "isCorrect": true
      },
      {
        "text": "Organizing files in an operating system",
        "isCorrect": true
      },
      {
        "text": "Organizing hierarchical structures in companies",
        "isCorrect": true
      },
      {
        "text": "Implementing sequential calculations",
        "isCorrect": false
      }
    ],
    "topic": "fromForms"
  },
  {
    "id": 185,
    "question": "Which of the following are valid characteristics of statically allocated arrays?",
    "answers": [
      {
        "text": "Must be freed using free()",
        "isCorrect": false
      },
      {
        "text": "Vector size can be determined at runtime",
        "isCorrect": false
      },
      {
        "text": "Size is fixed",
        "isCorrect": true
      },
      {
        "text": "Are allocated in the memory stack where they are declared",
        "isCorrect": true
      },
      {
        "text": "Can be resized with realloc()",
        "isCorrect": false
      }
    ],
    "topic": "fromForms"
  },
  {
    "id": 186,
    "question": "What is true about the pointer variable p after calling free(p)?",
    "answers": [
      {
        "text": "It retains the content, i.e., the Heap memory address it had at allocation",
        "isCorrect": true
      },
      {
        "text": "It is deallocated from the Stack segment where it was defined",
        "isCorrect": false
      },
      {
        "text": "It is copied to the Stack where it is accessed",
        "isCorrect": false
      },
      {
        "text": "The pointer is automatically reset to NULL",
        "isCorrect": false
      },
      {
        "text": "It is reset to a different Heap address",
        "isCorrect": false
      }
    ],
    "topic": "fromForms"
  },
  {
    "id": 187,
    "question": "What is the output of the following code?",
    "answers": [
      {
        "text": "v[0] = 10, pv[0] = 10",
        "isCorrect": true
      },
      {
        "text": "Compilation error: index operator not applicable to pointers",
        "isCorrect": false
      },
      {
        "text": "Compilation error: vector address cannot be assigned to pointer",
        "isCorrect": false
      },
      {
        "text": "v[0] = 10, pv[0] = 0",
        "isCorrect": false
      }
    ],
    "images": [
      {
        "src": "assets/fromForms/q30_01.png",
        "alt": "Question 30 image 1"
      }
    ],
    "topic": "fromForms"
  },
  {
    "id": 188,
    "question": "Which statements are true regarding singly linked lists?",
    "answers": [
      {
        "text": "A singly linked list is a linear structure",
        "isCorrect": true
      },
      {
        "text": "Nodes can be added/removed without knowing their count",
        "isCorrect": true
      },
      {
        "text": "Nodes store heterogeneous data",
        "isCorrect": false
      },
      {
        "text": "It allows sequential access",
        "isCorrect": true
      },
      {
        "text": "Always has only two nodes that are homogeneous",
        "isCorrect": false
      },
      {
        "text": "Each node stores multiple values of the same type",
        "isCorrect": false
      }
    ],
    "topic": "fromForms"
  },
  {
    "id": 189,
    "question": "What is the smallest value greater than 55 that can replace it in a BST with level-order: 55, 33, 77, 11, 44, 66, 88?",
    "answers": [
      {
        "text": "44",
        "isCorrect": false
      },
      {
        "text": "66",
        "isCorrect": true
      },
      {
        "text": "77",
        "isCorrect": false
      },
      {
        "text": "88",
        "isCorrect": false
      }
    ],
    "topic": "fromForms"
  },
  {
    "id": 190,
    "question": "Which of the following are AVL tree rotations used to rebalance?",
    "answers": [
      {
        "text": "Left-right rotation",
        "isCorrect": true
      },
      {
        "text": "Right rotation",
        "isCorrect": true
      },
      {
        "text": "Left rotation",
        "isCorrect": true
      },
      {
        "text": "Right-left rotation",
        "isCorrect": true
      }
    ],
    "topic": "fromForms"
  },
  {
    "id": 191,
    "question": "Which of the following are true about pointer variables in C?",
    "answers": [
      {
        "text": "Can be used in any arithmetic calculation",
        "isCorrect": false
      },
      {
        "text": "Has special declaration syntax",
        "isCorrect": true
      },
      {
        "text": "Stores a memory address",
        "isCorrect": true
      },
      {
        "text": "Can only be used to access the data segment",
        "isCorrect": false
      },
      {
        "text": "Can only be used to access heap memory",
        "isCorrect": false
      }
    ],
    "topic": "fromForms"
  },
  {
    "id": 192,
    "question": "Choose the correct code block to add a node with value 4 to the end of a singly linked list:",
    "answers": [
      {
        "text": "Opțiunea 1",
        "isCorrect": false
      },
      {
        "text": "Opțiunea 2",
        "isCorrect": false
      },
      {
        "text": "Opțiunea 3",
        "isCorrect": true
      },
      {
        "text": "Opțiunea 4",
        "isCorrect": false
      },
      {
        "text": "Opțiunea 5",
        "isCorrect": true
      }
    ],
    "images": [
      {
        "src": "assets/fromForms/q35_01.png",
        "alt": "Question 35 image 1"
      }
    ],
    "topic": "fromForms"
  },
  {
    "id": 193,
    "question": "What does chaining mean in a hash table?",
    "answers": [
      {
        "text": "Using an auxiliary array",
        "isCorrect": false
      },
      {
        "text": "Computing a hash function",
        "isCorrect": false
      },
      {
        "text": "Handling collisions through a list of elements",
        "isCorrect": true
      },
      {
        "text": "Duplicating data sets in memory",
        "isCorrect": false
      },
      {
        "text": "Translating the hash value into ASCII codes",
        "isCorrect": false
      }
    ],
    "topic": "fromForms"
  },
  {
    "id": 194,
    "question": "Which operation uses the Binary Search Tree data structure?",
    "answers": [
      {
        "text": "Clustering nodes based on a certain key value",
        "isCorrect": true
      },
      {
        "text": "Transitive closure",
        "isCorrect": false
      },
      {
        "text": "Topological sort",
        "isCorrect": false
      },
      {
        "text": "Depth-first traversal",
        "isCorrect": false
      }
    ],
    "topic": "fromForms"
  },
  {
    "id": 195,
    "question": "What value is printed by this C code? int v[] = {1, 2, 3, 4, 5}; printf(\"%d\", v[3]);",
    "answers": [
      {
        "text": "3",
        "isCorrect": false
      },
      {
        "text": "4",
        "isCorrect": true
      },
      {
        "text": "5",
        "isCorrect": false
      },
      {
        "text": "9",
        "isCorrect": false
      }
    ],
    "topic": "fromForms"
  },
  {
    "id": 196,
    "question": "Which of the following statements is true?",
    "answers": [
      {
        "text": "The function correctly implements the search operation for the parameter studName if it is a key in the hash table.",
        "isCorrect": true
      },
      {
        "text": "The function incorrectly implements the search operation for the parameter studName if it is not a key in the hash table.",
        "isCorrect": false
      },
      {
        "text": "The parameters of the insertStudent(struct Student*, int, struct Student) function are incorrectly declared in relation to how they are used.",
        "isCorrect": false
      },
      {
        "text": "The function correctly implements the search operation for the parameter studName if it is not a key in the hash table.",
        "isCorrect": false
      },
      {
        "text": "The function identifies all elements of type Student stored in the hash table.",
        "isCorrect": false
      }
    ],
    "images": [
      {
        "src": "assets/fromForms/q39_01.png",
        "alt": "Question 39 image 1"
      }
    ],
    "topic": "fromForms"
  },
  {
    "id": 197,
    "question": "What is correct about searching in a hash table with chaining?",
    "answers": [
      {
        "text": "Incorrect because hash allows direct access to a student list that caused a conflict",
        "isCorrect": false
      },
      {
        "text": "Incorrect because hash generates values outside the allocated range",
        "isCorrect": false
      },
      {
        "text": "Incorrect because hash cannot be used with string keys",
        "isCorrect": false
      },
      {
        "text": "Correct because it uses only sequential access",
        "isCorrect": false
      },
      {
        "text": "Correct because it uses the hash function followed by sequential search",
        "isCorrect": true
      }
    ],
    "topic": "fromForms"
  },
  {
    "id": 198,
    "question": "Complete the code to correctly free memory and nullify the pointer:",
    "answers": [
      {
        "text": "free(v)",
        "isCorrect": true
      },
      {
        "text": "v = NULL",
        "isCorrect": true
      }
    ],
    "images": [
      {
        "src": "assets/fromForms/q41_01.png",
        "alt": "Question 41 image 1"
      }
    ],
    "topic": "fromForms"
  },
  {
    "id": 199,
    "question": "What function is used to dynamically allocate memory for an array of elements in C?",
    "answers": [
      {
        "text": "malloc()",
        "isCorrect": true
      },
      {
        "text": "printf()",
        "isCorrect": false
      },
      {
        "text": "sizeof()",
        "isCorrect": false
      },
      {
        "text": "strlen()",
        "isCorrect": false
      },
      {
        "text": "scanf()",
        "isCorrect": false
      }
    ],
    "topic": "fromForms"
  },
  {
    "id": 200,
    "question": "Which of the following are situations where a right-left rotation is used in an AVL tree?",
    "answers": [
      {
        "text": "Left imbalance with a right child",
        "isCorrect": false
      },
      {
        "text": "Root has balance factor -2 and left child +1",
        "isCorrect": false
      },
      {
        "text": "Balance factor is 0",
        "isCorrect": false
      },
      {
        "text": "Root has balance factor +2 and right child -1",
        "isCorrect": true
      }
    ],
    "topic": "fromForms"
  },
  {
    "id": 201,
    "question": "What is the correct output of the following C code? int v[] = {10, 20}; int* pv = v; printf(\"v[0] = %d, pv[0] = %d\", v[0], pv[0]);",
    "answers": [
      {
        "text": "v[0] = 10, pv[0] = 10",
        "isCorrect": true
      },
      {
        "text": "v[0] = 1, pv[0] = 20",
        "isCorrect": false
      },
      {
        "text": "v[0] = 10, pv[0] = -20",
        "isCorrect": false
      },
      {
        "text": "Compilation error due to [] operator",
        "isCorrect": false
      },
      {
        "text": "Compilation error due to pointer assignment",
        "isCorrect": false
      }
    ],
    "topic": "fromForms"
  },
  {
    "id": 202,
    "question": "What is the correct statement about the function:",
    "answers": [
      {
        "text": "The function inserts an element at the beginning of a singly linked list.",
        "isCorrect": false
      },
      {
        "text": "The function inserts a node at the beginning of a circular doubly linked list.",
        "isCorrect": false
      },
      {
        "text": "The head of the list is passed by value so that it is not updated.",
        "isCorrect": false
      },
      {
        "text": "The function returns the useful information stored in the head of the list.",
        "isCorrect": true
      },
      {
        "text": "Deleting the container is equivalent to deleting the first",
        "isCorrect": true
      }
    ],
    "images": [
      {
        "src": "assets/fromForms/q46_01.png",
        "alt": "Question 46 image 1"
      }
    ],
    "topic": "fromForms"
  },
  {
    "id": 203,
    "question": "What are the advantages of linked lists over heaps?",
    "answers": [
      {
        "text": "Most efficient in sorting",
        "isCorrect": false
      },
      {
        "text": "Simplified dynamic memory management",
        "isCorrect": true
      },
      {
        "text": "Faster random access",
        "isCorrect": false
      },
      {
        "text": "Easier insertions/deletions in known positions",
        "isCorrect": true
      },
      {
        "text": "Direct access to min/max element",
        "isCorrect": false
      }
    ],
    "topic": "fromForms"
  },
  {
    "id": 204,
    "question": "What is true about pointer variable p after deallocating memory using free(p)?",
    "answers": [
      {
        "text": "It keeps the heap address it had at allocation",
        "isCorrect": true
      },
      {
        "text": "It is deallocated from the stack",
        "isCorrect": false
      },
      {
        "text": "It is copied to the stack",
        "isCorrect": false
      },
      {
        "text": "It is automatically set to NULL",
        "isCorrect": false
      },
      {
        "text": "It is reset to another heap address",
        "isCorrect": false
      }
    ],
    "topic": "fromForms"
  },
  {
    "id": 205,
    "question": "What is true about the following C function using linear probing in a hash table?",
    "answers": [
      {
        "text": "The function correctly implements the search operation for the studName parameter if it is a key in the hash table.",
        "isCorrect": true
      },
      {
        "text": "The function incorrectly implements the search operation for the studName parameter if it is not a key in the hash table.",
        "isCorrect": false
      },
      {
        "text": "The parameters of the function insertStudent(struct Student*, int, struct Student) are incorrectly declared relative to their usage.",
        "isCorrect": false
      },
      {
        "text": "The function correctly implements the search operation for the studName parameter if it is not a key in the hash table.",
        "isCorrect": false
      },
      {
        "text": "The function identifies all Student elements stored in the hash table.",
        "isCorrect": false
      }
    ],
    "images": [
      {
        "src": "assets/fromForms/q49_01.png",
        "alt": "Question 49 image 1"
      }
    ],
    "topic": "fromForms"
  },
  {
    "id": 206,
    "question": "Identify the problem in the following code: int* p; *p = 10;",
    "answers": [
      {
        "text": "Variable p is in read-only segment",
        "isCorrect": false
      },
      {
        "text": "Pointer is constant",
        "isCorrect": false
      },
      {
        "text": "Memory not allocated before use",
        "isCorrect": true
      },
      {
        "text": "Variable p contains null address",
        "isCorrect": false
      },
      {
        "text": "Cannot assign value 10",
        "isCorrect": false
      }
    ],
    "topic": "fromForms"
  },
  {
    "id": 207,
    "question": "What is the correct statement regarding the function:",
    "answers": [
      {
        "text": "The function inserts an element at the beginning of a singly linked list.",
        "isCorrect": false
      },
      {
        "text": "The function inserts a node at the beginning of a circular doubly linked list.",
        "isCorrect": false
      },
      {
        "text": "The head of the list is passed by value in order not to update it.",
        "isCorrect": false
      },
      {
        "text": "The function returns the useful information already present in the head of the list.",
        "isCorrect": true
      },
      {
        "text": "The function deletes the container (node) corresponding to the first node in the list.",
        "isCorrect": true
      }
    ],
    "images": [
      {
        "src": "assets/fromForms/q51_01.png",
        "alt": "Question 51 image 1"
      }
    ],
    "topic": "fromForms"
  },
  {
    "id": 208,
    "question": "What does the chaining mechanism in a hash table imply?",
    "answers": [
      {
        "text": "Using an auxiliary array",
        "isCorrect": false
      },
      {
        "text": "Computing a hash function",
        "isCorrect": false
      },
      {
        "text": "Handling collisions through a list of elements",
        "isCorrect": true
      },
      {
        "text": "Duplicating data in memory",
        "isCorrect": false
      },
      {
        "text": "Translating hash into ASCII",
        "isCorrect": false
      }
    ],
    "topic": "fromForms"
  },
  {
    "id": 209,
    "question": "Which of the following statements are true about pointer variables in C?",
    "answers": [
      {
        "text": "They can be used in any arithmetic calculation",
        "isCorrect": false
      },
      {
        "text": "They have a special syntax for declaration",
        "isCorrect": true
      },
      {
        "text": "They store a memory address",
        "isCorrect": true
      },
      {
        "text": "Only used to access the data segment",
        "isCorrect": false
      },
      {
        "text": "Only used to access heap memory",
        "isCorrect": false
      }
    ],
    "topic": "fromForms"
  },
  {
    "id": 210,
    "question": "What types of AVL rotations are used for balancing?",
    "answers": [
      {
        "text": "Left-right rotation",
        "isCorrect": true
      },
      {
        "text": "Right rotation",
        "isCorrect": true
      },
      {
        "text": "Left rotation",
        "isCorrect": true
      },
      {
        "text": "Right-left rotation",
        "isCorrect": true
      }
    ],
    "topic": "fromForms"
  },
  {
    "id": 211,
    "question": "Which operation uses the data structure “binary search tree”?",
    "answers": [
      {
        "text": "Clustering nodes based on a certain key value",
        "isCorrect": true
      },
      {
        "text": "Transitive closure",
        "isCorrect": false
      },
      {
        "text": "Topological sort",
        "isCorrect": false
      },
      {
        "text": "Depth-first traversal",
        "isCorrect": false
      }
    ],
    "topic": "fromForms"
  },
  {
    "id": 212,
    "question": "Which data structure is used to implement chaining in a hash table?",
    "answers": [
      {
        "text": "Tree structure",
        "isCorrect": false
      },
      {
        "text": "Heap structure",
        "isCorrect": false
      },
      {
        "text": "Matrix",
        "isCorrect": false
      },
      {
        "text": "Singly linked list",
        "isCorrect": true
      },
      {
        "text": "Vector",
        "isCorrect": false
      }
    ],
    "topic": "fromForms"
  },
  {
    "id": 213,
    "question": "Which of the following are valid ways to declare and/or initialize a statically allocated two-dimensional (2D) array m in the C language?",
    "answers": [
      {
        "text": "int mat [2][3]={ (1, 2, 3},{4, 5, 6};",
        "isCorrect": false
      },
      {
        "text": "int mat[][3] = {1, 2, 3},{4, 5, 6};",
        "isCorrect": false
      },
      {
        "text": "int mat[2][3] = {1, 2, 3, 4, 5, 6};",
        "isCorrect": true
      },
      {
        "text": "int mat[2][]= {(1, 2, 3),(4, 5, 6)};",
        "isCorrect": false
      },
      {
        "text": "int mat[][] = {(1, 2, 3),(4, 5, 6)};",
        "isCorrect": false
      }
    ],
    "topic": "fromForms"
  },
  {
    "id": 214,
    "question": "Accessing the max element from a max heap typically has complexity :",
    "answers": [
      {
        "text": "O(1)",
        "isCorrect": true
      },
      {
        "text": "O(N*N)",
        "isCorrect": false
      },
      {
        "text": "O(N)",
        "isCorrect": false
      },
      {
        "text": "O(N LOG N)",
        "isCorrect": false
      },
      {
        "text": "O(LOG N)",
        "isCorrect": false
      }
    ],
    "topic": "fromForms"
  },
  {
    "id": 215,
    "question": "What type of tree traversal is used in the saveflightsVector function?",
    "answers": [
      {
        "text": "postorder",
        "isCorrect": false
      },
      {
        "text": "inorder",
        "isCorrect": false
      },
      {
        "text": "preorder",
        "isCorrect": true
      },
      {
        "text": "breadth-first",
        "isCorrect": false
      }
    ],
    "images": [
      {
        "src": "assets/fromForms/q59_01.png",
        "alt": "Question 59 image 1"
      }
    ],
    "topic": "fromForms"
  },
  {
    "id": 216,
    "question": "If a node in a heap is at position \"i\" its left child is typically found at position:",
    "answers": [
      {
        "text": "-2i + 2",
        "isCorrect": false
      },
      {
        "text": "b: i/2",
        "isCorrect": false
      },
      {
        "text": "2i -1.",
        "isCorrect": false
      },
      {
        "text": "2i + 1",
        "isCorrect": true
      },
      {
        "text": "i-1",
        "isCorrect": false
      }
    ],
    "topic": "fromForms"
  },
  {
    "id": 217,
    "question": "Which memory segment is used for allocating local variables?",
    "answers": [
      {
        "text": "BSS (Block Started by Symbol)",
        "isCorrect": false
      },
      {
        "text": "Stack",
        "isCorrect": true
      },
      {
        "text": "Data",
        "isCorrect": false
      },
      {
        "text": "Heap",
        "isCorrect": false
      },
      {
        "text": "Code",
        "isCorrect": false
      }
    ],
    "topic": "fromForms"
  },
  {
    "id": 218,
    "question": "A singly linked list is best suited for:",
    "answers": [
      {
        "text": "Random access",
        "isCorrect": false
      },
      {
        "text": "Fixed-size data storage",
        "isCorrect": false
      },
      {
        "text": "c Frequent random searching",
        "isCorrect": false
      },
      {
        "text": "Binary searches",
        "isCorrect": false
      },
      {
        "text": "Sequential access and frequent modification",
        "isCorrect": true
      }
    ],
    "topic": "fromForms"
  },
  {
    "id": 219,
    "question": "What role does the parameter int* nr in the saveflightsvector function?",
    "answers": [
      {
        "text": "Remembers the address of the tree for traversal",
        "isCorrect": false
      },
      {
        "text": "Checks if the flight year is valid",
        "isCorrect": false
      },
      {
        "text": "Remembers the number of flights saved in the vector",
        "isCorrect": true
      },
      {
        "text": "Stores the code of the last flight inserted into the vector",
        "isCorrect": false
      }
    ],
    "images": [
      {
        "src": "assets/fromForms/q64_01.png",
        "alt": "Question 64 image 1"
      }
    ],
    "topic": "fromForms"
  },
  {
    "id": 220,
    "question": "A heap is usually visualized as:",
    "answers": [
      {
        "text": "Array of pointers",
        "isCorrect": false
      },
      {
        "text": "Binary Tree",
        "isCorrect": true
      },
      {
        "text": "Graph",
        "isCorrect": false
      },
      {
        "text": "Linked list",
        "isCorrect": false
      },
      {
        "text": "Hash table",
        "isCorrect": false
      }
    ],
    "topic": "fromForms"
  },
  {
    "id": 221,
    "question": "In a circular singly linked list, the last node points to:",
    "answers": [
      {
        "text": "Second node",
        "isCorrect": false
      },
      {
        "text": "First node",
        "isCorrect": true
      },
      {
        "text": "Itself",
        "isCorrect": false
      },
      {
        "text": "A random middle node",
        "isCorrect": false
      },
      {
        "text": "NULL",
        "isCorrect": false
      }
    ],
    "topic": "fromForms"
  },
  {
    "id": 222,
    "question": "In a binary search tree (BST) that maintains the total order relation(left key < parent key < right key),if a node that has two subtrees needs to be deleted, what steps are taken?",
    "answers": [
      {
        "text": "The maximum value in the left subtree is located.",
        "isCorrect": true
      },
      {
        "text": "The maximum value in the right subtree is located.",
        "isCorrect": false
      },
      {
        "text": "The node is deleted directly without any additional actions.",
        "isCorrect": false
      },
      {
        "text": "The rightmost node in the left subtree is located.",
        "isCorrect": true
      },
      {
        "text": "The minimum value in the right subtree is located.",
        "isCorrect": true
      }
    ],
    "topic": "fromForms"
  },
  {
    "id": 223,
    "question": "Identify the true statements about singly linked lists.",
    "answers": [
      {
        "text": "Allows quick random access",
        "isCorrect": false
      },
      {
        "text": "Efficient backward traversal",
        "isCorrect": false
      },
      {
        "text": "Each node has exactly two pointers",
        "isCorrect": false
      },
      {
        "text": "Efficient insertion if node position is known",
        "isCorrect": true
      },
      {
        "text": "Memory allocation is dynamic",
        "isCorrect": true
      }
    ],
    "topic": "fromForms"
  },
  {
    "id": 224,
    "question": "In the postorder traversal of a tree, the order of visiting is:",
    "answers": [
      {
        "text": "Current node - subtrees",
        "isCorrect": false
      },
      {
        "text": "Current node - leaves",
        "isCorrect": false
      },
      {
        "text": "Right subtree - left subtree → current node",
        "isCorrect": false
      },
      {
        "text": "Left subtree - right subtree - current node",
        "isCorrect": true
      },
      {
        "text": "Current node - right subtree - left subtree",
        "isCorrect": false
      }
    ],
    "topic": "fromForms"
  },
  {
    "id": 225,
    "question": "Where the int data type is a long(4 bytes per int)?",
    "answers": [
      {
        "text": "0x00C7FED8",
        "isCorrect": true
      }
    ],
    "images": [
      {
        "src": "assets/fromForms/q71_01.png",
        "alt": "Question 71 image 1"
      }
    ],
    "topic": "fromForms"
  },
  {
    "id": 226,
    "question": "Arrange the C code:",
    "answers": [
      {
        "text": "i=0;",
        "isCorrect": true
      },
      {
        "text": "ht[i]=s",
        "isCorrect": true
      }
    ],
    "images": [
      {
        "src": "assets/fromForms/q72_01.png",
        "alt": "Question 72 image 1"
      }
    ],
    "topic": "fromForms"
  },
  {
    "id": 227,
    "question": "What is wrong with the following code snippet?",
    "answers": [
      {
        "text": "No pounter was used for dynamic allocation",
        "isCorrect": false
      },
      {
        "text": "Exceeds the arrays bounds",
        "isCorrect": true
      },
      {
        "text": "The element at position i is accessed incorrectly using the [] operator",
        "isCorrect": false
      },
      {
        "text": "Allocation error because realloc() should be used instead of malloc()",
        "isCorrect": false
      },
      {
        "text": "The variable i was not declared",
        "isCorrect": false
      }
    ],
    "images": [
      {
        "src": "assets/fromForms/q73_01.png",
        "alt": "Question 73 image 1"
      }
    ],
    "topic": "fromForms"
  },
  {
    "id": 228,
    "question": "Which are correct?",
    "answers": [
      {
        "text": "deletion of an element from a list",
        "isCorrect": false
      },
      {
        "text": "adding a node at the end of the list",
        "isCorrect": true
      },
      {
        "text": "adding a node at the begging of the list",
        "isCorrect": false
      },
      {
        "text": "searching for a node with payload info",
        "isCorrect": false
      },
      {
        "text": "inserting into a circular list",
        "isCorrect": true
      }
    ],
    "images": [
      {
        "src": "assets/fromForms/q74_01.png",
        "alt": "Question 74 image 1"
      }
    ],
    "topic": "fromForms"
  },
  {
    "id": 229,
    "question": "Which of the following statements is true for a one-dimensional array?",
    "answers": [
      {
        "text": "occupies a contiguous space of memory.",
        "isCorrect": true
      },
      {
        "text": "contains elements allocated in separate memory zones;",
        "isCorrect": false
      },
      {
        "text": "allows only sequential access to elements;",
        "isCorrect": false
      },
      {
        "text": "is a dynamic heterogeneous data structure;",
        "isCorrect": false
      }
    ],
    "topic": "grile_curs_sdd"
  },
  {
    "id": 230,
    "question": "Consider the structures and the function below, whose call is: prim = functie(prim, stud); Which of the following statements is true?\nCode:\ntypedef struct {\n    int id;\n    char* nume;\n    float medie;\n} Student;\n\ntypedef struct {\n    Student st;\n    struct Nod* next;\n} Nod;\n\nvoid functie(Nod *p, Student s) {\n    Nod* nou;\n    nou = (Nod*)malloc(1 * sizeof(Nod));\n    nou->st = s;\n    nou->next = p;\n    p = nou;\n}\n\nprim = functie(prim, stud);",
    "answers": [
      {
        "text": "The function allows the insertion of a node into a simple list of students; the address of the first node in the list is updated after each insertion",
        "isCorrect": false
      },
      {
        "text": "The function allows the insertion of a node into a simple list of students; the address of the first node in the list is updated only upon the insertion of the first student into the list",
        "isCorrect": false
      },
      {
        "text": "The function call causes compilation errors",
        "isCorrect": true
      },
      {
        "text": "The function does not correctly return the update of the head address of the singly linked list",
        "isCorrect": true
      },
      {
        "text": "The function does not correctly allocate the node necessary for storing a student's data",
        "isCorrect": false
      }
    ],
    "topic": "grile_curs_sdd"
  },
  {
    "id": 231,
    "question": "Consider the structures and the function below, whose call is: functie(prim); Which of the following statements is true?\nCode:\ntypedef struct {\n    int id;\n    char* nume;\n    float medie;\n} Student;\n\ntypedef struct {\n    Student st;\n    struct Nod* next;\n} Nod;\n\nvoid functie(Nod *p) {\n    while(p) {\n        printf(\"%d %s %5.2f\\n\", p->st.id, p->st.nume, p->st.medie);\n    }\n}\n\nfunctie(prim);",
    "answers": [
      {
        "text": "The function displays the content of the first node endlessly",
        "isCorrect": true
      },
      {
        "text": "The function incorrectly accesses parameter p and causes a compilation error",
        "isCorrect": false
      },
      {
        "text": "the function modifies the address of the first node of the list",
        "isCorrect": false
      },
      {
        "text": "The function causes a run-time error (execution error)",
        "isCorrect": false
      },
      {
        "text": "the function does not modify the address of the first node of the list",
        "isCorrect": true
      }
    ],
    "topic": "grile_curs_sdd"
  },
  {
    "id": 232,
    "question": "What does the following code sequence display/return?\nCode:\nfloat s = 0;\nfor (int i = 0; i < nrlin; i++)\n    for (int j = 0; j < nrcol; j++)\n        if (mat[i][j] != 0) s++;\nif (s / (float)(nrlin * nrcol) < 0.3) return s;",
    "answers": [
      {
        "text": "fill factor of a matrix;",
        "isCorrect": false
      },
      {
        "text": "the degree of sparsity of a matrix.",
        "isCorrect": false
      },
      {
        "text": "the number of non-zero elements in a matrix;",
        "isCorrect": true
      },
      {
        "text": "matrix density;",
        "isCorrect": false
      }
    ],
    "topic": "grile_curs_sdd"
  },
  {
    "id": 233,
    "question": "Which of the following statements correctly allocates memory for an array with 5 integer elements, where n = 5?",
    "answers": [
      {
        "text": "int* v = (int*)malloc(int * sizeof(n));",
        "isCorrect": false
      },
      {
        "text": "int* n = (int*)malloc(n * sizeof(int));",
        "isCorrect": false
      },
      {
        "text": "int* v = (int)malloc(n * sizeof(int));",
        "isCorrect": true
      },
      {
        "text": "int* v = (int)malloc(n * sizeof(int*));",
        "isCorrect": false
      }
    ],
    "topic": "grile_curs_sdd"
  },
  {
    "id": 234,
    "question": "Consider the structures and the function below. Which of the following statements is true?\nCode:\ntypedef struct {\n    int id;\n    char* nume;\n    float medie;\n} Student;\n\ntypedef struct {\n    Student* st;\n    struct Nod *next, *prev;\n} Nod;\n\ntypedef struct {\n    struct Nod *p, *u;\n} lst;\n\nlst functie(lst l, Student *pStd) {\n    Nod *nou;\n    nou = (Nod*)malloc(sizeof(Nod));\n    nou->st = pStd;\n    nou->next = 0;\n    nou->prev = l.u;\n    if(!l.p) l.u = nou;\n    else { l.u->next = nou; l.u = nou; }\n    return l;\n}",
    "answers": [
      {
        "text": "The function allows the creation of a doubly linked list that cannot be parsed starting from the last node",
        "isCorrect": false
      },
      {
        "text": "The function allows the creation of a double list that can be parsed starting from the first node",
        "isCorrect": false
      },
      {
        "text": "The function causes execution errors (run-time errors)",
        "isCorrect": false
      },
      {
        "text": "The function does not correctly update the address of the first node",
        "isCorrect": true
      },
      {
        "text": "The function inserts a student into a doubly linked list, at the beginning of the list",
        "isCorrect": false
      }
    ],
    "topic": "grile_curs_sdd"
  },
  {
    "id": 235,
    "question": "What is the value of the element mat[1][1] from the matrix: int mat[2][5] = {{10}, {20, 30}};?",
    "answers": [
      {
        "text": "0",
        "isCorrect": false
      },
      {
        "text": "20",
        "isCorrect": false
      },
      {
        "text": "30",
        "isCorrect": true
      },
      {
        "text": "10",
        "isCorrect": false
      }
    ],
    "topic": "grile_curs_sdd"
  },
  {
    "id": 236,
    "question": "Which of the following application areas is not specific to the stack data structure?",
    "answers": [
      {
        "text": "simulation of serving processes;",
        "isCorrect": true
      },
      {
        "text": "conversion between number bases",
        "isCorrect": false
      },
      {
        "text": "evaluation of mathematical expressions;",
        "isCorrect": false
      },
      {
        "text": "implementation of sorting algorithms (quicksort);",
        "isCorrect": false
      }
    ],
    "topic": "grile_curs_sdd"
  },
  {
    "id": 237,
    "question": "Which of the following statements correctly allocates memory for an int pointer and initializes that variable with the value 5?",
    "answers": [
      {
        "text": "int* n = (int)malloc(sizeof(int*)); n = 5;",
        "isCorrect": false
      },
      {
        "text": "int* n = (int*)malloc(sizeof(int)); n = 5;",
        "isCorrect": false
      },
      {
        "text": "int* n = (int*)malloc(n * sizeof(int)); *n = 5;",
        "isCorrect": false
      },
      {
        "text": "int* n = (int*)malloc(sizeof(int)); *n = 5;",
        "isCorrect": true
      }
    ],
    "topic": "grile_curs_sdd"
  },
  {
    "id": 238,
    "question": "What does the following code sequence achieve?\nCode:\nvoid dezalocare(nod *cap)\n{\n    nod *p = cap, *q;\n    while(p)\n    {\n        q = p->next;\n        p = q;\n        free(p);\n    }\n}",
    "answers": [
      {
        "text": "deallocation of a simple list;",
        "isCorrect": false
      },
      {
        "text": "deallocation of a stack structure;",
        "isCorrect": false
      },
      {
        "text": "an erroneous deallocation;",
        "isCorrect": true
      },
      {
        "text": "deallocation of a queue type structure;",
        "isCorrect": false
      }
    ],
    "topic": "grile_curs_sdd"
  },
  {
    "id": 239,
    "question": "Which of the following options performs a complete deallocation of a node in the doubly linked list below?\nCode:\ntypedef struct\n{\n    int* cod;\n    char* denumire;\n    float* cant;\n    float* pret;\n} produs;\n\ntypedef struct\n{\n    produs pr;\n    struct nod* prev, *next;\n} nod;",
    "answers": [
      {
        "text": "free(p->pr.code); free(p->pr.name); free(p->pr.quantity); free(p->pr.price); free(p);",
        "isCorrect": true
      },
      {
        "text": "free(p->pr.name); free(p);",
        "isCorrect": false
      },
      {
        "text": "free(p->pr.code); free(p->pr.name); free(p->pr.quantity); free(p->pr.price);",
        "isCorrect": false
      },
      {
        "text": "free(p->pr.cod); free(p->pr.cant); free(p->pr.pret); free(p);",
        "isCorrect": false
      }
    ],
    "topic": "grile_curs_sdd"
  },
  {
    "id": 240,
    "question": "Which of the collision avoidance mechanisms in a hash table avoids the creation of collision groups (cluster zones) within the table?",
    "answers": [
      {
        "text": "overflow area;",
        "isCorrect": false
      },
      {
        "text": "linear probing;",
        "isCorrect": false
      },
      {
        "text": "quadratic probing;",
        "isCorrect": false
      },
      {
        "text": "chaining;",
        "isCorrect": false
      },
      {
        "text": "re-hashing;",
        "isCorrect": true
      }
    ],
    "topic": "grile_curs_sdd"
  },
  {
    "id": 241,
    "question": "Which of the examples below correctly and completely initializes a matrix with 3 rows and 2 columns?",
    "answers": [
      {
        "text": "int m1[][2] = {{1, 2}, {3, 4}, {5, 6}};",
        "isCorrect": true
      },
      {
        "text": "int m1[3][] = {{1, 2, 3}, {4, 5, 6}};",
        "isCorrect": false
      },
      {
        "text": "int m1[2][3] = {{1, 2}, {3, 4}, {5, 6}};",
        "isCorrect": false
      },
      {
        "text": "int m1[2][] = {{1, 2}, {3, 4}, {5, 6}};",
        "isCorrect": false
      }
    ],
    "topic": "grile_curs_sdd"
  },
  {
    "id": 242,
    "question": "Consider the structures and functions below. Which of the following statements is true?\nCode:\ntypedef struct {\n    int id;\n    char* nume;\n    float medie;\n} Student;\n\ntypedef struct {\n    Student st;\n    struct Nod* next;\n} Nod;\n\nNod* f1(Nod *p, Student s) {\n    Nod* nou;\n    nou = (Nod*)malloc(1 * sizeof(Nod));\n    nou->st.id = s.id;\n    nou->st.nume = (char*)malloc((strlen(s.nume) + 1) * sizeof(char));\n    strcpy(nou->st.nume, s.nume);\n    nou->next = p;\n    return nou;\n}\n\nint f2(char* str, int s) {\n    int temp = 0, poz;\n    for(int i = 0; i < strlen(str); i++)\n        temp += str[i];\n    poz = temp % s;\n    return poz;\n}\n\nvoid f3(Nod** x, Student s, int st) {\n    int k;\n    k = f2(s.nume, st);\n    x[k] = f1(x[k], s);\n}",
    "answers": [
      {
        "text": "Function f1 incorrectly implements the chaining mechanism for collision avoidance",
        "isCorrect": false
      },
      {
        "text": "Function f2 incorrectly implements string handling",
        "isCorrect": false
      },
      {
        "text": "function f3 inserts a student into a hash table with a linear probing mechanism for collision avoidance",
        "isCorrect": false
      },
      {
        "text": "Function f1 incorrectly implements the linear probing mechanism for collision avoidance",
        "isCorrect": false
      },
      {
        "text": "The function f3 inserts a student into a hash table with a chaining mechanism for collision avoidance",
        "isCorrect": true
      }
    ],
    "topic": "grile_curs_sdd"
  },
  {
    "id": 243,
    "question": "What does the following code sequence accomplish?\nCode:\ndenumire = (char*)malloc(strlen(buffer+1)*sizeof(char));",
    "answers": [
      {
        "text": "allocation of a memory space with the buffer length for the variable name;",
        "isCorrect": false
      },
      {
        "text": "copying the characters occupied by the buffer string into the name string;",
        "isCorrect": false
      },
      {
        "text": "An erroneous allocation of memory space for the variable denumire;",
        "isCorrect": true
      },
      {
        "text": "Initialization of the variable denumire with the corresponding memory space allocation;",
        "isCorrect": false
      }
    ],
    "topic": "grile_curs_sdd"
  },
  {
    "id": 244,
    "question": "Which of the following options correctly indicates the element at row i and column j of a matrix?",
    "answers": [
      {
        "text": "*((pnumem+i)+j)",
        "isCorrect": false
      },
      {
        "text": "*(*(pnumem+i)+j)",
        "isCorrect": true
      },
      {
        "text": "*(pnumem+i+j)",
        "isCorrect": false
      },
      {
        "text": "*(*(*pnumem+i)+j)",
        "isCorrect": false
      }
    ],
    "topic": "grile_curs_sdd"
  },
  {
    "id": 245,
    "question": "Consider the structure and the source code sequence below.\nWhich of the following statements is true?\nCode:\ntypedef struct {\n    int id;\n    char *nume;\n    float medie;\n} Student;\n\nStudent stud;\nstud.nume = (char*)malloc((strlen(\"Ionescu\") + 1) * sizeof(char));\nstrcpy(stud.nume, \"Ionescu\");\nif(stud.nume)\n    free(stud.nume);\nstud.nume = (char*)malloc((strlen(\"Vasilescu\") + 1) * sizeof(char));\nstrcpy(stud.nume, \"Vasilescu\");",
    "answers": [
      {
        "text": "The sequence is incorrect because it allocates a number of bytes larger than the one necessary for storing a string in heap memory",
        "isCorrect": false
      },
      {
        "text": "the sequence is incorrect because it deallocates the heap memory space for the student named \"Ionescu\"",
        "isCorrect": false
      },
      {
        "text": "The code sequence is correct and allows accessing the string \"Vasilescu\" through the expression stud.nume",
        "isCorrect": true
      },
      {
        "text": "The sequence is incorrect because it copies the string \"Vasilescu\" over the heap memory location allocated for the string \"Ionescu\"",
        "isCorrect": false
      },
      {
        "text": "The sequence is incorrect because it generates source code compilation errors",
        "isCorrect": false
      }
    ],
    "topic": "grile_curs_sdd"
  },
  {
    "id": 246,
    "question": "Which of the following statements is true in a stack data structure?",
    "answers": [
      {
        "text": "succ(Z[j]) = Z[j+1];",
        "isCorrect": true
      },
      {
        "text": "succ(Z[j]) = Z[j-1];",
        "isCorrect": false
      },
      {
        "text": "pred(Z[j]) = Z[j-1];",
        "isCorrect": true
      },
      {
        "text": "pred(Z[j+1]) = Z[j];",
        "isCorrect": true
      }
    ],
    "topic": "grile_curs_sdd"
  },
  {
    "id": 247,
    "question": "How many bytes does a node of the simple list whose useful information is of type \"produs\" occupy?\nCode:\ntypedef struct\n{\n    int cod;\n    char* denumire;\n    float cantitate;\n    float pret;\n} produs;\n\ntypedef struct\n{\n    produs inf;\n    struct nodls* next;\n} nodls;",
    "answers": [
      {
        "text": "16 bytes;",
        "isCorrect": false
      },
      {
        "text": "24 bytes;",
        "isCorrect": false
      },
      {
        "text": "20 bytes;",
        "isCorrect": true
      },
      {
        "text": "8 bytes;",
        "isCorrect": false
      }
    ],
    "topic": "grile_curs_sdd"
  },
  {
    "id": 248,
    "question": "Consider the following function header: void citire(float ***mat, int *l, int *c). The function returns:",
    "answers": [
      {
        "text": "a pointer to a matrix",
        "isCorrect": false
      },
      {
        "text": "returns nothing",
        "isCorrect": true
      },
      {
        "text": "a vector",
        "isCorrect": false
      },
      {
        "text": "matrix",
        "isCorrect": false
      }
    ],
    "topic": "grile_curs_sdd"
  },
  {
    "id": 249,
    "question": "Which of the collision avoidance mechanisms in a hash table involves grouping the collisions into a secondary area allocated to the elements that generate collisions?",
    "answers": [
      {
        "text": "chaining;",
        "isCorrect": false
      },
      {
        "text": "overflow area;",
        "isCorrect": true
      },
      {
        "text": "re-hashing;",
        "isCorrect": false
      },
      {
        "text": "quadratic probing;",
        "isCorrect": false
      },
      {
        "text": "linear probing;",
        "isCorrect": false
      }
    ],
    "topic": "grile_curs_sdd"
  },
  {
    "id": 250,
    "question": "Which of the following statements is false for the simple list?",
    "answers": [
      {
        "text": "allows only sequential access to elements;",
        "isCorrect": false
      },
      {
        "text": "nodes allocated as separate memory elements;",
        "isCorrect": false
      },
      {
        "text": "occupies a contiguous space of memory.",
        "isCorrect": true
      },
      {
        "text": "homogeneous dynamic data structure;",
        "isCorrect": false
      }
    ],
    "topic": "grile_curs_sdd"
  },
  {
    "id": 251,
    "question": "What does the following sequence of code achieve?\nCode:\nnod *aux = p, *q;\nwhile(aux->next)\n{\n    q = aux->next;\n    free(aux);\n    aux = q;\n}\nif (p = NULL) u = NULL;",
    "answers": [
      {
        "text": "Erroneous deallocation of a queue-type structure;",
        "isCorrect": true
      },
      {
        "text": "Deallocation of a queue structure with the deletion of the useful information;",
        "isCorrect": false
      },
      {
        "text": "deallocation of the nodes of a stack-type structure;",
        "isCorrect": false
      },
      {
        "text": "Deallocation of a doubly linked list structure;",
        "isCorrect": false
      }
    ],
    "topic": "grile_curs_sdd"
  },
  {
    "id": 252,
    "question": "What does the following sequence of code accomplish?\nCode:\nint extrage(book *val, nod **p)\n{\n    if (!(*p)) return -1;\n    *val = (*p)->inf;\n    nod *aux = (*p);\n    (*p) = (*p)->next;\n    free(aux);\n    return 0;\n}",
    "answers": [
      {
        "text": "An erroneous extraction of a node from a stack;",
        "isCorrect": false
      },
      {
        "text": "extraction of a node from a queue;",
        "isCorrect": false
      },
      {
        "text": "Removing a node from a stack;",
        "isCorrect": true
      },
      {
        "text": "an erroneous extraction of a node from a queue;",
        "isCorrect": false
      }
    ],
    "topic": "grile_curs_sdd"
  },
  {
    "id": 253,
    "question": "What is the time complexity of accessing an array element by index?",
    "answers": [
      {
        "text": "O(1)",
        "isCorrect": true
      },
      {
        "text": "O(log n)",
        "isCorrect": false
      },
      {
        "text": "O(n)",
        "isCorrect": false
      },
      {
        "text": "O(n log n)",
        "isCorrect": false
      }
    ],
    "topic": "arrays"
  },
  {
    "id": 254,
    "question": "Which operation is expensive in a fixed-size array when inserting near the beginning?",
    "answers": [
      {
        "text": "Shifting following elements to make room",
        "isCorrect": true
      },
      {
        "text": "Reading the first element",
        "isCorrect": false
      },
      {
        "text": "Reading the array length",
        "isCorrect": false
      },
      {
        "text": "Comparing two indexes",
        "isCorrect": false
      }
    ],
    "topic": "arrays"
  },
  {
    "id": 255,
    "question": "What does contiguous storage usually improve?",
    "answers": [
      {
        "text": "Cache locality",
        "isCorrect": true
      },
      {
        "text": "Pointer chasing",
        "isCorrect": false
      },
      {
        "text": "Hash collisions",
        "isCorrect": false
      },
      {
        "text": "Tree balancing",
        "isCorrect": false
      }
    ],
    "topic": "arrays"
  },
  {
    "id": 256,
    "question": "What is a linked list node typically composed of?",
    "answers": [
      {
        "text": "Stored data plus one or more links to other nodes",
        "isCorrect": true
      },
      {
        "text": "Only contiguous memory cells",
        "isCorrect": false
      },
      {
        "text": "Only a hash function",
        "isCorrect": false
      },
      {
        "text": "Only a comparison function",
        "isCorrect": false
      }
    ],
    "topic": "linked_lists"
  },
  {
    "id": 257,
    "question": "What is the cost of searching an unsorted singly linked list by value?",
    "answers": [
      {
        "text": "O(n)",
        "isCorrect": true
      },
      {
        "text": "O(1)",
        "isCorrect": false
      },
      {
        "text": "O(log n)",
        "isCorrect": false
      },
      {
        "text": "O(n log n)",
        "isCorrect": false
      }
    ],
    "topic": "linked_lists"
  },
  {
    "id": 258,
    "question": "Which linked list operation can be O(1) if the target position/node is already known?",
    "answers": [
      {
        "text": "Insertion after a known node",
        "isCorrect": true
      },
      {
        "text": "Searching by value",
        "isCorrect": false
      },
      {
        "text": "Sorting the list",
        "isCorrect": false
      },
      {
        "text": "Finding the middle without extra information",
        "isCorrect": false
      }
    ],
    "topic": "linked_lists"
  },
  {
    "id": 259,
    "question": "In a binary search tree, where are values smaller than a node usually stored?",
    "answers": [
      {
        "text": "In the left subtree",
        "isCorrect": true
      },
      {
        "text": "In the right subtree",
        "isCorrect": false
      },
      {
        "text": "Only at the root",
        "isCorrect": false
      },
      {
        "text": "Outside the tree",
        "isCorrect": false
      }
    ],
    "topic": "trees"
  },
  {
    "id": 260,
    "question": "What traversal visits left subtree, node, then right subtree?",
    "answers": [
      {
        "text": "In-order traversal",
        "isCorrect": true
      },
      {
        "text": "Pre-order traversal",
        "isCorrect": false
      },
      {
        "text": "Post-order traversal",
        "isCorrect": false
      },
      {
        "text": "Level-order traversal",
        "isCorrect": false
      }
    ],
    "topic": "trees"
  },
  {
    "id": 261,
    "question": "What is the main risk of an unbalanced binary search tree?",
    "answers": [
      {
        "text": "Operations can degrade to O(n)",
        "isCorrect": true
      },
      {
        "text": "It cannot store keys",
        "isCorrect": false
      },
      {
        "text": "It always uses no memory",
        "isCorrect": false
      },
      {
        "text": "It becomes a hash table",
        "isCorrect": false
      }
    ],
    "topic": "trees"
  }
];

// --- App Logic ---

const BANK = window.QUIZ_QUESTIONS || [];

let questions = [];
let currentIndex = 0;
let selectedCount = 20;
let selectedMode = 'mixed';
let selectedTopic = 'all';
let answerHistory = [];
let totalPoints = 0;
let streak = 0;
let bestStreak = 0;

const SESSION_KEY = 'sdd_quiz_session';

function saveSession() {
  const state = {
    questions, currentIndex, selectedCount, selectedMode, totalPoints, streak, bestStreak,
    answerHistory: answerHistory.map(h => ({
      q: h.q, fullyCorrect: h.fullyCorrect, points: h.points, maxPoints: h.maxPoints,
      selected: [...h.selected], correctIdx: [...h.correctIdx]
    }))
  };
  try { localStorage.setItem(SESSION_KEY, JSON.stringify(state)); } catch (e) {}
}

function readSession() {
  try {
    const s = JSON.parse(localStorage.getItem(SESSION_KEY));
    if (!s || !s.questions || !s.questions.length) return null;
    if (s.currentIndex >= s.questions.length) return null;
    return s;
  } catch (e) { return null; }
}

function loadSession() {
  const s = readSession();
  if (!s) return false;
  questions = s.questions;
  currentIndex = s.currentIndex;
  selectedCount = s.selectedCount;
  selectedMode = s.selectedMode;
  totalPoints = s.totalPoints;
  streak = s.streak || 0;
  bestStreak = s.bestStreak || 0;
  answerHistory = (s.answerHistory || []).map(h => ({
    ...h, selected: new Set(h.selected), correctIdx: new Set(h.correctIdx)
  }));
  return true;
}

function clearSession() {
  try { localStorage.removeItem(SESSION_KEY); } catch (e) {}
}

const SEEN_KEY = 'sdd_quiz_seen_ids';
function loadSeen() {
  try { return new Set(JSON.parse(localStorage.getItem(SEEN_KEY) || '[]')); }
  catch (e) { return new Set(); }
}
function saveSeen(set) {
  try { localStorage.setItem(SEEN_KEY, JSON.stringify([...set])); } catch (e) {}
}

let selected = new Set();
let revealed = false;
let currentSetExplainOpen = null;
let currentToggleExplain = null;

// --- Streak ---
function updateStreak(correct) {
  if (correct) {
    streak++;
    if (streak > bestStreak) bestStreak = streak;
  } else {
    streak = 0;
  }
  const hudStreak = document.getElementById('hud-streak');
  const streakDisplay = document.getElementById('streak-display');
  if (streak >= 2) {
    hudStreak.style.display = 'flex';
    streakDisplay.textContent = streak;
    hudStreak.classList.add('hot');
    setTimeout(() => hudStreak.classList.remove('hot'), 400);
  } else {
    hudStreak.style.display = 'none';
  }
}

// --- Score popup ---
function showScorePopup(pts, correct) {
  const popup = document.createElement('div');
  popup.className = 'score-popup ' + (correct ? 'correct' : 'wrong');
  popup.textContent = correct ? '+' + pts.toFixed(2) : '+' + pts.toFixed(2);
  document.body.appendChild(popup);
  setTimeout(() => popup.remove(), 1100);
}

// --- Helpers ---
function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function escapeHtml(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function buildHighlightedCode(code, annotations) {
  const used = [];
  const ranges = [];
  (annotations || []).forEach(an => {
    let from = 0, idx;
    while ((idx = code.indexOf(an.find, from)) !== -1) {
      const a = idx, b = idx + an.find.length;
      if (!used.some(u => !(b <= u[0] || a >= u[1]))) {
        used.push([a, b]); ranges.push({ start: a, end: b, n: an.n }); break;
      }
      from = idx + 1;
    }
  });
  ranges.sort((x, y) => x.start - y.start);
  let html = '', pos = 0;
  ranges.forEach(r => {
    if (r.start < pos) return;
    html += escapeHtml(code.slice(pos, r.start));
    html += `<mark class="hl" data-n="${r.n}"><sup class="hl-badge">${r.n}</sup>${escapeHtml(code.slice(r.start, r.end))}</mark>`;
    pos = r.end;
  });
  html += escapeHtml(code.slice(pos));
  return html;
}

function hasCodeAnnotations(q) {
  return !!(splitQuestion(q.question).code && q.annotations && q.annotations.length);
}

function formatExplain(text) {
  return escapeHtml(text).replace(/`([^`]+)`/g, '<span class="kw">$1</span>');
}

function explanationBodyHtml(q) {
  let html = '';
  if (q.explanation) html += `<div class="explain-text">${formatExplain(q.explanation)}</div>`;
  if (hasCodeAnnotations(q)) {
    html += '<div class="explain-section-label">In the code</div><ul class="note-list">';
    q.annotations.forEach(an => {
      html += `<li data-n="${an.n}"><span class="note-num">${an.n}</span><span>${formatExplain(an.note)}</span></li>`;
    });
    html += '</ul>';
  }
  if (q.walkthrough && q.walkthrough.length) {
    html += '<div class="explain-section-label">How it runs</div><ol class="walkthrough">';
    q.walkthrough.forEach((s, i) => {
      html += `<li><span class="step-num">${i + 1}</span><span>${formatExplain(s)}</span></li>`;
    });
    html += '</ol>';
  }
  if (!html) html = '<div class="explain-text" style="color:var(--text-secondary)">No explanation available yet.</div>';
  return html;
}

// ponytail: regex C highlighter (~25 lines), no dep — runs offline on file://.
// ceiling: token-based, not a real parser; won't get every macro/typedef-as-type, good enough.
const C_KW = new Set("auto break case const continue default do else enum extern for goto if inline register return sizeof static struct switch typedef union volatile while".split(' '));
const C_TY = new Set("int char float double void short long signed unsigned size_t FILE bool NULL true false".split(' '));
function highlightC(code) {
  const re = /(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|(^[ \t]*#[^\n]*)|(\b\d[\w.]*\b)|([A-Za-z_]\w*)/gm;
  let out = '', last = 0, m;
  while ((m = re.exec(code))) {
    out += escapeHtml(code.slice(last, m.index));
    const t = m[0];
    let cls = m[1] ? 'c-com' : m[2] ? 'c-str' : m[3] ? 'c-pre'
      : m[4] ? 'c-num' : C_KW.has(t) ? 'c-kw' : C_TY.has(t) ? 'c-ty' : '';
    out += cls ? `<span class="${cls}">${escapeHtml(t)}</span>` : escapeHtml(t);
    last = m.index + t.length;
  }
  return out + escapeHtml(code.slice(last));
}

function codeBlockHtml(q) {
  const parts = splitQuestion(q.question);
  if (!parts.code) return '';
  const inner = hasCodeAnnotations(q)
    ? buildHighlightedCode(parts.code, q.annotations)
    : highlightC(parts.code);
  return `<div class="question-code"><pre>${inner}</pre></div>`;
}

function flashPair(root, n) {
  root.querySelectorAll('mark.hl, .note-list li').forEach(el => el.classList.remove('active'));
  root.querySelectorAll(`[data-n="${n}"]`).forEach(el => el.classList.add('active'));
  const li = root.querySelector(`.note-list li[data-n="${n}"]`);
  if (li) li.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}
function wireExplainInteractions(root) {
  root.querySelectorAll('.note-list li').forEach(li => li.addEventListener('click', () => flashPair(root, li.dataset.n)));
  root.querySelectorAll('mark.hl').forEach(m => m.addEventListener('click', () => flashPair(root, m.dataset.n)));
}

function calculatePoints(correctSet, selectedSet, totalQuestions) {
  const totalCorrect = correctSet.size;
  const maxQuestionScore = 10.0 / totalQuestions;
  if (totalCorrect === 0) return selectedSet.size === 0 ? maxQuestionScore : 0;
  const valuePerCorrect = maxQuestionScore / totalCorrect;
  const penalty = maxQuestionScore * 0.2;
  let correctSel = 0, wrongSel = 0;
  selectedSet.forEach(i => { if (correctSet.has(i)) correctSel++; else wrongSel++; });
  return Math.max(0, correctSel * valuePerCorrect - wrongSel * penalty);
}

function correctIndexSet(q) {
  const s = new Set();
  q.answers.forEach((a, i) => { if (a.isCorrect) s.add(i); });
  return s;
}

const CODE_RE = /^\s*(SET\s+SERVEROUTPUT|DECLARE\b|BEGIN\b|END\b|END;|CREATE\b|CURSOR\b|SELECT\b|INSERT\b|UPDATE\b|DELETE\b|FOR\s|WHILE\b|IF\s|ELSIF\b|ELSE\b|EXCEPTION\b|OPEN\b|FETCH\b|CLOSE\b|LOOP\b|RETURN\b|DBMS_OUTPUT|RAISE\b|COMMIT\b|ROLLBACK\b|PRAGMA\b|WHEN\b|\/$|[A-Za-z_][A-Za-z0-9_]*\s*:?=|:new|:old)/;
function looksLikeCode(line) {
  if (CODE_RE.test(line)) return true;
  if (/%TYPE|%ROWTYPE|%ROWCOUNT|\|\||;\s*$/.test(line)) return true;
  return false;
}
function splitQuestion(text) {
  if (text.indexOf('\n') === -1) return { intro: text, code: '', outro: '' };
  const lines = text.split('\n');
  const mi = lines.findIndex(l => /^\s*Code:\s*$/i.test(l));
  if (mi !== -1) {
    const codeLines = lines.slice(mi + 1);
    while (codeLines.length && /^\s*$/.test(codeLines[0])) codeLines.shift();
    while (codeLines.length && /^\s*$/.test(codeLines[codeLines.length - 1])) codeLines.pop();
    // ponytail: peel a trailing prose prompt after the code (fixes the ID #10-style overflow).
    // ceiling: a code block legitimately ending in a multi-word comment line would also be peeled.
    let outro = '';
    let lastBlank = -1;
    for (let i = codeLines.length - 1; i >= 0; i--) if (/^\s*$/.test(codeLines[i])) { lastBlank = i; break; }
    if (lastBlank !== -1) {
      const tail = codeLines.slice(lastBlank + 1);
      if (tail.length && tail.every(l => /\S/.test(l) && /\s/.test(l.trim()) && !looksLikeCode(l))) {
        outro = tail.join('\n').trim();
        codeLines.length = lastBlank;
        while (codeLines.length && /^\s*$/.test(codeLines[codeLines.length - 1])) codeLines.pop();
      }
    }
    return { intro: lines.slice(0, mi).join('\n').trim(), code: codeLines.join('\n'), outro };
  }
  let first = -1, last = -1;
  for (let i = 0; i < lines.length; i++) {
    if (looksLikeCode(lines[i])) { if (first === -1) first = i; last = i; }
  }
  if (first === -1) return { intro: text, code: '', outro: '' };
  return {
    intro: lines.slice(0, first).join('\n').replace(/\n*\s*Code:\s*$/i, '').trim(),
    code: lines.slice(first, last + 1).join('\n'),
    outro: lines.slice(last + 1).join('\n').trim()
  };
}

function isCodeQ(q) { return !!splitQuestion(q.question).code; }

function pickFrom(pool, n, seen) {
  if (n <= 0 || pool.length === 0) return [];
  if (n > pool.length) n = pool.length;
  let fresh = pool.filter(q => !seen.has(q.id));
  const maxRepeat = Math.floor(n * 0.35);
  if (fresh.length < n - maxRepeat) {
    pool.forEach(q => seen.delete(q.id));
    fresh = pool.slice();
  }
  const stale = pool.filter(q => seen.has(q.id));
  let chosen = shuffle(fresh).slice(0, n);
  if (chosen.length < n) chosen = chosen.concat(shuffle(stale).slice(0, n - chosen.length));
  chosen.forEach(q => seen.add(q.id));
  return chosen;
}

function topicPool(topic) {
  return (!topic || topic === 'all') ? BANK : BANK.filter(q => q.topic === topic);
}

function buildQuiz(mode, count, topic) {
  const study = topicPool(topic);
  const seen = loadSeen();
  let chosen;
  if (mode === 'mixed') {
    chosen = pickFrom(study, Math.min(count, study.length), seen);
  } else {
    const coding = study.filter(isCodeQ);
    const theory = study.filter(q => !isCodeQ(q));
    const primary = mode === 'coding' ? coding : theory;
    const secondary = mode === 'coding' ? theory : coding;
    let nP, nS;
    if (count >= study.length) {
      nP = primary.length;
      nS = Math.round(secondary.length * 0.3);
    } else {
      nP = Math.min(Math.round(count * 0.7), primary.length);
      nS = Math.min(count - nP, secondary.length);
    }
    let need = count >= study.length ? 0 : count - (nP + nS);
    if (need > 0) { const a = Math.min(need, primary.length - nP); nP += a; need -= a; }
    if (need > 0) { const a = Math.min(need, secondary.length - nS); nS += a; }
    chosen = pickFrom(primary, nP, seen).concat(pickFrom(secondary, nS, seen));
  }
  saveSeen(seen);
  return shuffle(chosen);
}

function renderSetup() {
  document.getElementById('setup-screen').style.display = 'block';
  document.getElementById('quiz-screen').style.display = 'none';
  document.getElementById('results-screen').style.display = 'none';
  document.getElementById('custom-count-input').max = BANK.length;
  const cont = document.getElementById('continue-btn');
  const s = readSession();
  if (s) {
    cont.style.display = 'block';
    cont.textContent = `Continue Quiz \u2014 question ${s.currentIndex + 1} of ${s.questions.length}`;
  } else {
    cont.style.display = 'none';
  }
}

function continueQuiz() {
  if (!loadSession()) { renderSetup(); return; }
  document.getElementById('setup-screen').style.display = 'none';
  document.getElementById('quiz-screen').style.display = 'block';
  document.getElementById('results-screen').style.display = 'none';
  document.getElementById('score-display').textContent = totalPoints.toFixed(2);
  renderQuestion();
}

function startQuiz() {
  const poolSize = topicPool(selectedTopic).length;
  let count;
  if (selectedCount === 'all') count = poolSize;
  else if (selectedCount === 'custom') {
    count = parseInt(document.getElementById('custom-count-input').value, 10);
    if (!count || count < 1) count = 1;
  } else count = selectedCount;
  if (count > poolSize) count = poolSize;

  questions = buildQuiz(selectedMode, count, selectedTopic).map(q => ({
    id: q.id, question: q.question, answers: shuffle(q.answers),
    explanation: q.explanation, annotations: q.annotations, walkthrough: q.walkthrough,
    images: q.images
  }));
  currentIndex = 0;
  answerHistory = [];
  totalPoints = 0;
  streak = 0;
  bestStreak = 0;

  document.getElementById('setup-screen').style.display = 'none';
  document.getElementById('quiz-screen').style.display = 'block';
  document.getElementById('results-screen').style.display = 'none';
  document.getElementById('score-display').textContent = '0.00';
  document.getElementById('hud-streak').style.display = 'none';
  saveSession();
  renderQuestion();
}

function renderQuestion() {
  const q = questions[currentIndex];
  selected = new Set();
  revealed = false;
  const correctSet = correctIndexSet(q);
  const isMulti = correctSet.size > 1;

  document.getElementById('question-meta').textContent = `Question ${currentIndex + 1} of ${questions.length}  \u00b7  ID #${q.id}`;
  document.getElementById('progress-text').textContent = `${currentIndex + 1}/${questions.length}`;
  document.getElementById('progress-fill').style.width = `${(currentIndex / questions.length) * 100}%`;

  const note = document.getElementById('multi-note');
  if (isMulti) { note.style.display = 'inline-block'; note.textContent = 'Multiple Answers'; }
  else note.style.display = 'none';

  const parts = splitQuestion(q.question);
  document.getElementById('question-text').textContent = [parts.intro, parts.outro].filter(Boolean).join('\n\n');
  const codeEl = document.getElementById('question-code');
  if (parts.code) { codeEl.style.display = 'block'; codeEl.querySelector('pre').innerHTML = highlightC(parts.code); }
  else codeEl.style.display = 'none';

  const imgEl = document.getElementById('question-image');
  if (q.images && q.images.length) {
    imgEl.style.display = 'block';
    imgEl.innerHTML = q.images.map(im => `<img src="${escapeHtml(im.src)}" alt="${escapeHtml(im.alt || '')}">`).join('');
  } else { imgEl.style.display = 'none'; imgEl.innerHTML = ''; }

  const answersEl = document.getElementById('answers');
  answersEl.innerHTML = '';
  q.answers.forEach((ans, idx) => {
    const btn = document.createElement('button');
    btn.className = 'answer-btn' + (isMulti ? ' multi' : '');
    btn.dataset.idx = idx;
    btn.innerHTML = `<span class="answer-letter">${String.fromCharCode(65 + idx)}</span><span>${escapeHtml(ans.text)}</span><span class="answer-icon"></span>`;
    btn.onclick = () => onAnswerClick(idx, isMulti);
    answersEl.appendChild(btn);
  });

  document.getElementById('qa-wrap').classList.remove('is-open');
  const whyBtn = document.getElementById('why-btn');
  whyBtn.style.display = 'none';
  whyBtn.classList.remove('is-active');
  document.getElementById('explain-window').setAttribute('aria-hidden', 'true');
  document.getElementById('explain-body').innerHTML = '';
  currentSetExplainOpen = null;
  currentToggleExplain = null;

  saveSession();
  const next = document.getElementById('next-btn');
  next.disabled = true;
  next.textContent = isMulti ? 'Check Answers' : 'Check Answer';
  next.onclick = checkAnswers;
}

function onAnswerClick(idx, isMulti) {
  if (revealed) return;
  if (isMulti) {
    if (selected.has(idx)) selected.delete(idx); else selected.add(idx);
    document.querySelectorAll('.answer-btn').forEach(btn => {
      btn.classList.toggle('selected', selected.has(parseInt(btn.dataset.idx, 10)));
    });
    document.getElementById('next-btn').disabled = selected.size === 0;
  } else {
    selected = new Set([idx]);
    document.querySelectorAll('.answer-btn').forEach(btn => {
      btn.classList.toggle('selected', selected.has(parseInt(btn.dataset.idx, 10)));
    });
    document.getElementById('next-btn').disabled = false;
  }
}

function setsEqual(a, b) {
  if (a.size !== b.size) return false;
  for (const x of a) if (!b.has(x)) return false;
  return true;
}

function checkAnswers() {
  if (selected.size === 0) return;
  reveal();
}

function reveal() {
  revealed = true;
  const q = questions[currentIndex];
  const correctSet = correctIndexSet(q);

  document.querySelectorAll('.answer-btn').forEach(btn => {
    const i = parseInt(btn.dataset.idx, 10);
    btn.disabled = true;
    btn.classList.remove('selected');
    const icon = btn.querySelector('.answer-icon');
    if (correctSet.has(i)) {
      btn.classList.add(selected.has(i) ? 'correct' : 'missed');
      if (selected.has(i) && icon) icon.textContent = '\u2713';
      if (!selected.has(i) && icon) icon.textContent = '\u2713';
    } else if (selected.has(i)) {
      btn.classList.add('wrong');
      if (icon) icon.textContent = '\u2717';
    }
  });

  const pts = calculatePoints(correctSet, selected, questions.length);
  totalPoints += pts;
  const maxQ = 10.0 / questions.length;
  const fullyCorrect = setsEqual(selected, correctSet);
  answerHistory.push({
    q, selected: new Set(selected), correctIdx: correctSet,
    fullyCorrect, points: pts, maxPoints: maxQ
  });

  updateStreak(fullyCorrect);
  document.getElementById('score-display').textContent = totalPoints.toFixed(2);
  showScorePopup(pts, fullyCorrect);

  const parts = splitQuestion(q.question);
  const annotated = hasCodeAnnotations(q);
  const qaWrap = document.getElementById('qa-wrap');
  const pre = document.getElementById('question-code').querySelector('pre');
  const why = document.getElementById('why-btn');
  const win = document.getElementById('explain-window');

  document.getElementById('explain-body').innerHTML = explanationBodyHtml(q);
  why.style.display = 'inline-flex';

  function setExplainOpen(open) {
    qaWrap.classList.toggle('is-open', open);
    win.setAttribute('aria-hidden', open ? 'false' : 'true');
    why.classList.toggle('is-active', open);
    if (annotated) {
      if (open) pre.innerHTML = buildHighlightedCode(parts.code, q.annotations);
      else pre.textContent = parts.code;
    }
    if (open) wireExplainInteractions(qaWrap);
  }
  const toggleExplain = () => setExplainOpen(!qaWrap.classList.contains('is-open'));
  why.onclick = toggleExplain;
  document.getElementById('explain-close').onclick = () => setExplainOpen(false);
  win.onclick = (e) => { if (e.target === win) setExplainOpen(false); };
  currentSetExplainOpen = setExplainOpen;
  currentToggleExplain = toggleExplain;

  const next = document.getElementById('next-btn');
  next.textContent = currentIndex >= questions.length - 1 ? 'See Results' : 'Next Question';
  next.disabled = false;
  next.onclick = nextQuestion;
}

function nextQuestion() {
  currentIndex++;
  saveSession();
  if (currentIndex >= questions.length) showResults();
  else renderQuestion();
}

function getGradeInfo(pct) {
  if (pct >= 95) return { grade: 'A+', label: 'Outstanding!', color: '#10b981' };
  if (pct >= 85) return { grade: 'A', label: 'Excellent!', color: '#10b981' };
  if (pct >= 75) return { grade: 'B', label: 'Good Job!', color: '#3b82f6' };
  if (pct >= 65) return { grade: 'C', label: 'Not Bad', color: '#f59e0b' };
  if (pct >= 50) return { grade: 'D', label: 'Needs Work', color: '#f97316' };
  return { grade: 'F', label: 'Keep Studying', color: '#ef4444' };
}

let resultsFilter = 'wrong';

function showResults() {
  clearSession();
  document.getElementById('quiz-screen').style.display = 'none';
  document.getElementById('results-screen').style.display = 'block';

  const pct = Math.round((totalPoints / 10.0) * 100);
  const gradeInfo = getGradeInfo(pct);
  const correctCount = answerHistory.filter(h => h.fullyCorrect).length;
  const wrongCount = answerHistory.length - correctCount;

  document.getElementById('results-grade').textContent = gradeInfo.grade;
  document.getElementById('results-grade-label').textContent = gradeInfo.label;
  document.getElementById('final-score').textContent = `${totalPoints.toFixed(2)} / 10.00`;
  document.getElementById('final-percent').textContent = `${pct}% \u2014 ${correctCount}/${questions.length} fully correct`;

  document.getElementById('stat-correct').textContent = correctCount;
  document.getElementById('stat-wrong').textContent = wrongCount;
  document.getElementById('stat-streak').textContent = bestStreak;

  resultsFilter = 'wrong';
  document.querySelectorAll('.results-tab').forEach(t => t.classList.toggle('active', t.dataset.filter === 'wrong'));
  renderResultsList();
}

function renderResultsList() {
  const list = document.getElementById('results-list');
  list.innerHTML = '';

  const items = resultsFilter === 'wrong'
    ? answerHistory.filter(h => !h.fullyCorrect)
    : answerHistory;

  if (items.length === 0) {
    if (resultsFilter === 'wrong') {
      list.innerHTML = '<div style="text-align:center; color:var(--success); font-weight:700; padding:20px;">Perfect score! No mistakes.</div>';
    } else {
      list.innerHTML = '<div style="text-align:center; color:var(--text-secondary); padding:20px;">No questions to show.</div>';
    }
    return;
  }

  items.forEach((h, idx) => {
    const q = h.q;
    const parts = splitQuestion(q.question);
    const your = q.answers.filter((_, i) => h.selected.has(i)).map(a => a.text).join('  \u2022  ') || '(none)';
    const corr = q.answers.filter((_, i) => h.correctIdx.has(i)).map(a => a.text).join('  \u2022  ');
    const div = document.createElement('div');
    div.className = 'result-item';
    div.style.animationDelay = (idx * 0.05) + 's';

    let badgeHtml = '';
    if (!h.fullyCorrect) {
      const partialPts = h.points > 0;
      badgeHtml = partialPts
        ? '<span class="result-badge partial-badge">Partial</span>'
        : '<span class="result-badge wrong-badge">Wrong</span>';
    } else {
      badgeHtml = '<span class="result-badge" style="background:var(--success-bg);color:var(--success);">Correct</span>';
    }

    let html = `<div class="result-item-header">${badgeHtml}<span style="font-size:0.85rem;color:var(--text-secondary);">Q${answerHistory.indexOf(h) + 1}</span></div>`;
    html += `<div class="q">${escapeHtml([parts.intro, parts.outro].filter(Boolean).join('\n'))}</div>`;
    html += codeBlockHtml(q);
    if (!h.fullyCorrect) {
      html += `<div class="your">Your answer: ${escapeHtml(your)}</div>`;
      html += `<div class="correct-ans">Correct answer${h.correctIdx.size > 1 ? 's' : ''}: ${escapeHtml(corr)}</div>`;
    }
    html += `<div class="explain-panel" style="margin-top:12px;">${explanationBodyHtml(q)}</div>`;
    div.innerHTML = html;
    list.appendChild(div);
    wireExplainInteractions(div);
  });
}

// --- Event Listeners ---
document.querySelectorAll('.count-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.count-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const c = btn.dataset.count;
    if (c === 'custom') {
      selectedCount = 'custom';
      document.getElementById('custom-input-wrapper').classList.add('visible');
      document.getElementById('custom-count-input').focus();
    } else {
      selectedCount = (c === 'all') ? 'all' : parseInt(c, 10);
      document.getElementById('custom-input-wrapper').classList.remove('visible');
    }
  });
});

document.querySelectorAll('.mode-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.mode-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    selectedMode = btn.dataset.mode;
  });
});

document.querySelectorAll('.topic-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.topic-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    selectedTopic = btn.dataset.topic;
  });
});

document.querySelectorAll('.results-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.results-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    resultsFilter = tab.dataset.filter;
    renderResultsList();
  });
});

document.querySelector('.count-btn[data-count="20"]').classList.add('active');
document.getElementById('start-btn').addEventListener('click', () => startQuiz());
document.getElementById('continue-btn').addEventListener('click', continueQuiz);
document.getElementById('restart-btn').addEventListener('click', renderSetup);
document.getElementById('custom-count-input').addEventListener('keypress', e => { if (e.key === 'Enter') startQuiz(); });

// Theme system: color picker + dark mode toggle
(function() {
  const root = document.documentElement;
  const toggle = document.getElementById('theme-toggle');
  const picker = document.getElementById('color-picker');

  function isDark() { return root.getAttribute('data-theme') === 'dark'; }

  function updateModeIcon() {
    toggle.textContent = isDark() ? 'Light' : 'Dark';
  }

  function updateActiveSwatch() {
    const current = root.getAttribute('data-color') || 'slate-deep';
    picker.querySelectorAll('.color-swatch').forEach(s => {
      s.classList.toggle('active', s.dataset.color === current);
    });
  }

  toggle.addEventListener('click', () => {
    if (isDark()) root.removeAttribute('data-theme');
    else root.setAttribute('data-theme', 'dark');
    try { localStorage.setItem('sdd_quiz_mode', isDark() ? 'dark' : 'light'); } catch (e) {}
    updateModeIcon();
  });

  picker.addEventListener('click', (e) => {
    const swatch = e.target.closest('.color-swatch');
    if (!swatch) return;
    const color = swatch.dataset.color;
    if (color === 'slate') root.removeAttribute('data-color');
    else root.setAttribute('data-color', color);
    try { localStorage.setItem('sdd_quiz_color', color); } catch (e) {}
    updateActiveSwatch();
  });

  updateModeIcon();
  updateActiveSwatch();
})();

// Keyboard shortcuts
document.addEventListener('keydown', e => {
  if (e.target && /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
  const quizVisible = document.getElementById('quiz-screen').style.display !== 'none';

  if (e.key === 'Escape' && currentSetExplainOpen) {
    currentSetExplainOpen(false);
    return;
  }

  if (!quizVisible) {
    if (e.key === 'Enter') { e.preventDefault(); startQuiz(); }
    return;
  }

  if ((e.key === 'w' || e.key === 'W') && revealed && currentToggleExplain) {
    e.preventDefault();
    currentToggleExplain();
    return;
  }

  if ((e.key === 'Enter' || e.key === ' ') && !e.target.closest('.explain-inner')) {
    e.preventDefault();
    if (!revealed) {
      if (selected.size > 0) { reveal(); }
    } else {
      nextQuestion();
    }
    return;
  }
});

renderSetup();


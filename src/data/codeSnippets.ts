export interface CodeSnippet {
  id: number;
  title: string;
  language: string;
  code: string;
  description: string;
}
export const codeSnippets: CodeSnippet[] = [
  {
    id: 1,
    title: "First Come First Serve",
    language: "C++",
    code: `
#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n;
    cout << "Enter number of processes: ";
    cin >> n;

    vector<int> bt(n), wt(n), tat(n);

    cout << "Enter Burst Time for each process:\n";
    for (int i = 0; i < n; i++) {
        cout << "P" << i + 1 << ": ";
        cin >> bt[i];
    }

    // Waiting time for first process is always 0
    wt[0] = 0;

    // Calculate waiting time for each process
    for (int i = 1; i < n; i++) {
        wt[i] = wt[i - 1] + bt[i - 1];
    }

    // Calculate Turnaround Time = Waiting Time + Burst Time
    for (int i = 0; i < n; i++) {
        tat[i] = wt[i] + bt[i];
    }

    // Display results
    cout << "\nProcess\tBurst Time\tWaiting Time\tTurnaround Time\n";
    float totalWT = 0, totalTAT = 0;
    for (int i = 0; i < n; i++) {
        cout << "P" << i + 1 << "\t" << bt[i] << "\t\t" << wt[i] << "\t\t" << tat[i] << endl;
        totalWT += wt[i];
        totalTAT += tat[i];
    }

    cout << "\nAverage Waiting Time = " << totalWT / n;
    cout << "\nAverage Turnaround Time = " << totalTAT / n << endl;

    return 0;
}
    `,
    description: "",
  },
  {
    id: 2,
    title: "FIFO",
    language: "C++",
    code: `
#include <iostream>
#include <vector>
#include <queue>
using namespace std;

int main() {
    int n, f;
    cout << "Enter number of pages: ";
    cin >> n;

    vector<int> pages(n);
    cout << "Enter page reference string: ";
    for (int i = 0; i < n; i++)
        cin >> pages[i];

    cout << "Enter number of frames: ";
    cin >> f;

    vector<int> frames;
    queue<int> q;  // To keep track of order (FIFO)
    int pageFaults = 0;

    for (int i = 0; i < n; i++) {
        int current = pages[i];
        bool found = false;

        // Check if page is already in frame
        for (int j = 0; j < frames.size(); j++) {
            if (frames[j] == current) {
                found = true;
                break;
            }
        }

        // If page not found -> Page Fault occurs
        if (!found) {
            pageFaults++;

            // If frame is full, remove oldest page (FIFO)
            if (frames.size() == f) {
                int oldest = q.front();
                q.pop();

                // Remove from frames
                for (int k = 0; k < frames.size(); k++) {
                    if (frames[k] == oldest) {
                        frames.erase(frames.begin() + k);
                        break;
                    }
                }
            }

            // Add new page
            frames.push_back(current);
            q.push(current);
        }

        // Display frames after each step
        cout << "Step " << i + 1 << ": ";
        for (int x : frames)
            cout << x << " ";
        cout << endl;
    }

    cout << "\nTotal Page Faults = " << pageFaults << endl;
    cout << "Total Page Hits = " << n - pageFaults << endl;

    return 0;
}
    `,
    description: "",
  },
  {
    id: 3,
    title: "LRU",
    language: "C++",
    code: `
#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    int n, f;
    cout << "Enter number of pages: ";
    cin >> n;

    vector<int> pages(n);
    cout << "Enter page reference string: ";
    for (int i = 0; i < n; i++)
        cin >> pages[i];

    cout << "Enter number of frames: ";
    cin >> f;

    vector<int> frames;
    vector<int> recent; // To store last used index of each frame
    int pageFaults = 0;

    for (int i = 0; i < n; i++) {
        int current = pages[i];
        bool found = false;

        // Check if page is already present in frame
        for (int j = 0; j < frames.size(); j++) {
            if (frames[j] == current) {
                found = true;
                recent[j] = i; // Update recent usage
                break;
            }
        }

        // If page not found -> Page Fault
        if (!found) {
            pageFaults++;

            // If frame is full, remove Least Recently Used page
            if (frames.size() == f) {
                int lruIndex = min_element(recent.begin(), recent.end()) - recent.begin();
                frames[lruIndex] = current;
                recent[lruIndex] = i;
            } else {
                // Still space in frame
                frames.push_back(current);
                recent.push_back(i);
            }
        }

        // Display frames after each step
        cout << "Step " << i + 1 << ": ";
        for (int x : frames)
            cout << x << " ";
        cout << endl;
    }

    cout << "\nTotal Page Faults = " << pageFaults << endl;
    cout << "Total Page Hits = " << n - pageFaults << endl;

    return 0;
}
    `,
    description: "",
  },
  {
    id: 4,
    title: "Optimal",
    language: "C++",
    code: `
#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

// Function to find the page to be replaced
int predict(vector<int>& pages, vector<int>& frames, int n, int index) {
    int res = -1, farthest = index;
    for (int i = 0; i < frames.size(); i++) {
        int j;
        for (j = index; j < n; j++) {
            if (frames[i] == pages[j]) {
                if (j > farthest) {
                    farthest = j;
                    res = i;
                }
                break;
            }
        }
        // If the page is never used again
        if (j == n)
            return i;
    }
    // If all pages are going to be used, return farthest
    return (res == -1) ? 0 : res;
}

int main() {
    int n, f;
    cout << "Enter number of pages: ";
    cin >> n;

    vector<int> pages(n);
    cout << "Enter page reference string: ";
    for (int i = 0; i < n; i++)
        cin >> pages[i];

    cout << "Enter number of frames: ";
    cin >> f;

    vector<int> frames;
    int pageFaults = 0;

    for (int i = 0; i < n; i++) {
        int current = pages[i];
        bool found = false;

        // Check if page is already present
        for (int j = 0; j < frames.size(); j++) {
            if (frames[j] == current) {
                found = true;
                break;
            }
        }

        // If not found -> Page fault
        if (!found) {
            pageFaults++;

            // If there is space, simply add the page
            if (frames.size() < f) {
                frames.push_back(current);
            } else {
                // Replace the page that won't be used for the longest time
                int pos = predict(pages, frames, n, i + 1);
                frames[pos] = current;
            }
        }

        // Display current frames
        cout << "Step " << i + 1 << ": ";
        for (int x : frames)
            cout << x << " ";
        cout << endl;
    }

    cout << "\nTotal Page Faults = " << pageFaults << endl;
    cout << "Total Page Hits = " << n - pageFaults << endl;

    return 0;
}
    `,
    description: "",
  },
  {
    id: 5,
    title: "Pass 1 & 2",
    language: "C++",
    code: `
#include <bits/stdc++.h>
using namespace std;

map<string, int> IS = {{"STOP", 0}, {"ADD", 1}, {"SUB", 2}, {"MULT", 3},
                       {"MOVER", 4}, {"MOVEM", 5}, {"DIV", 6},
                       {"READ", 7}, {"PRINT", 8}};
map<string, int> DL = {{"DC", 1}, {"DS", 2}};
map<string, int> AD = {{"START", 1}, {"END", 2}, {"LTORG", 5}};
map<string, int> REG = {{"AREG", 1}, {"BREG", 2}, {"CREG", 3}, {"DREG", 4}};

struct Symbol {
    string name;
    int address;
};
struct Literal {
    string value;
    int address;
};

vector<Symbol> symtab;
vector<Literal> littab;
vector<int> pooltab = {0}; 
vector<string> intermediate;

int LC = 0; 

int getSymbolAddress(string name) {
    for (auto &s : symtab)
        if (s.name == name) return s.address;
    return -1;
}
int getLiteralAddress(string value) {
    for (auto &l : littab)
        if (l.value == value) return l.address;
    return -1;
}

void pass1(vector<string> code) {
    for (auto line : code) {
        stringstream ss(line);
        string label, opcode, op1, op2;
        ss >> label;
        if (IS.count(label) || DL.count(label) || AD.count(label)) {
            opcode = label;
            label = "";
        } else {
            ss >> opcode; 
        }
        ss >> op1 >> op2;

        if (opcode == "START") {
            LC = stoi(op1);
            intermediate.push_back("(AD,01) (C," + op1 + ")");
            continue;
        }

        if (!label.empty()) {
            symtab.push_back({label, LC});
        }

        if (IS.count(opcode)) {
            string ic = "(IS," + to_string(IS[opcode]) + ")";
            if (!op1.empty() && REG.count(op1))
                ic += " (R," + to_string(REG[op1]) + ")";
            if (!op2.empty()) {
                if (op2[0] == '=') {
                    littab.push_back({op2, -1});
                    ic += " (L," + to_string(littab.size()) + ")";
                } else {
                    symtab.push_back({op2, -1});
                    ic += " (S," + to_string(symtab.size()) + ")";
                }
            }
            intermediate.push_back(ic);
            LC++;
        }

        else if (DL.count(opcode)) {
            string ic = "(DL," + to_string(DL[opcode]) + ")";
            if (opcode == "DC") {
                ic += " (C," + op1 + ")";
                LC++;
            } else if (opcode == "DS") {
                LC += stoi(op1);
                ic += " (C," + op1 + ")";
            }
            intermediate.push_back(ic);
        }

        else if (opcode == "LTORG") {
            for (int i = pooltab.back(); i < littab.size(); i++) {
                littab[i].address = LC++;
            }
            pooltab.push_back(littab.size());
            intermediate.push_back("(AD,05)");
        }

        else if (opcode == "END") {
            for (int i = pooltab.back(); i < littab.size(); i++) {
                littab[i].address = LC++;
            }
            pooltab.push_back(littab.size());
            intermediate.push_back("(AD,02)");
            break;
        }
    }
}

void pass2() {
    cout << "\n--- MACHINE CODE ---\n";
    int lineNo = 0;
    for (auto ic : intermediate) {
        if (ic.find("(IS") != string::npos) {
            stringstream ss(ic);
            string token;
            vector<string> parts;
            while (ss >> token) parts.push_back(token);

            int opcode = stoi(parts[0].substr(4, 1));
            int reg = 0, addr = 0;

            if (parts.size() > 1 && parts[1].find("(R,") != string::npos)
                reg = stoi(parts[1].substr(3, 1));

            if (parts.size() > 2) {
                if (parts[2].find("(S,") != string::npos) {
                    int idx = stoi(parts[2].substr(3, 1)) - 1;
                    addr = symtab[idx].address;
                } else if (parts[2].find("(L,") != string::npos) {
                    int idx = stoi(parts[2].substr(3, 1)) - 1;
                    addr = littab[idx].address;
                }
            }
            cout << LC++ << " : " << opcode << " " << reg << " " << addr << endl;
        }
    }
}

int main() {
    vector<string> code = {
        "START 200",
        "MOVER AREG,='5'",
        "ADD BREG,ONE",
        "SUB AREG,='1'",
        "MOVEM AREG,TEMP",
        "ONE DC 1",
        "TEMP DS 1",
        "LTORG",
        "END"
    };

    pass1(code);

    cout << "---- INTERMEDIATE CODE ----\n";
    for (auto s : intermediate) cout << s << endl;

    cout << "\n---- SYMBOL TABLE ----\n";
    for (int i = 0; i < symtab.size(); i++)
        cout << i + 1 << "\t" << symtab[i].name << "\t" << symtab[i].address << endl;

    cout << "\n---- LITERAL TABLE ----\n";
    for (int i = 0; i < littab.size(); i++)
        cout << i + 1 << "\t" << littab[i].value << "\t" << littab[i].address << endl;

    cout << "\n---- POOL TABLE ----\n";
    for (auto p : pooltab) cout << p << " ";
    cout << endl;

    pass2();

    return 0;
}
    `,
    description: "",
  },
  {
    id: 6,
    title: "Priority",
    language: "C++",
    code: `
#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

struct Process {
    int id;       // Process ID
    int bt;       // Burst Time
    int priority; // Priority (smaller value = higher priority)
    int wt;       // Waiting Time
    int tat;      // Turnaround Time
};

int main() {
    int n;
    cout << "Enter number of processes: ";
    cin >> n;

    vector<Process> p(n);

    cout << "Enter Burst Time and Priority for each process:\n";
    for (int i = 0; i < n; i++) {
        p[i].id = i + 1;
        cout << "P" << p[i].id << " Burst Time: ";
        cin >> p[i].bt;
        cout << "P" << p[i].id << " Priority: ";
        cin >> p[i].priority;
    }

    // Sort processes by priority (smaller number = higher priority)
    sort(p.begin(), p.end(), [](Process a, Process b) {
        return a.priority < b.priority;
    });

    // Calculate Waiting Time
    p[0].wt = 0;
    for (int i = 1; i < n; i++) {
        p[i].wt = 0;
        for (int j = 0; j < i; j++)
            p[i].wt += p[j].bt;
    }

    // Calculate Turnaround Time
    for (int i = 0; i < n; i++)
        p[i].tat = p[i].bt + p[i].wt;

    // Display results
    float totalWT = 0, totalTAT = 0;
    cout << "\nProcess\tBurst Time\tPriority\tWaiting Time\tTurnaround Time\n";
    for (int i = 0; i < n; i++) {
        cout << "P" << p[i].id << "\t" << p[i].bt << "\t\t" << p[i].priority
             << "\t\t" << p[i].wt << "\t\t" << p[i].tat << endl;
        totalWT += p[i].wt;
        totalTAT += p[i].tat;
    }

    cout << "\nAverage Waiting Time = " << totalWT / n;
    cout << "\nAverage Turnaround Time = " << totalTAT / n << endl;

    return 0;
}
    `,
    description: "",
  },
  {
    id: 7,
    title: "Py GUI",
    language: "Python",
    code: `
import tkinter as tk
from tkinter import messagebox

# Function for button click event
def submit_action():
    name = name_entry.get()
    email = email_entry.get()
    if name == "" or email == "":
        messagebox.showwarning("Warning", "Please fill all fields!")
    else:
        messagebox.showinfo("Success", f"Hello {name}! Your email {email} is registered.")

# Create main window
root = tk.Tk()
root.title("User Registration Form")
root.geometry("400x300")
root.config(bg="#e6f2ff")  # Light blue background

# Heading Label
tk.Label(root, text="User Registration", font=("Arial", 16, "bold"), bg="#e6f2ff", fg="blue").pack(pady=10)

# Name Label and Entry
tk.Label(root, text="Name:", font=("Arial", 12), bg="#e6f2ff").pack(pady=5)
name_entry = tk.Entry(root, width=30)
name_entry.pack()

# Email Label and Entry
tk.Label(root, text="Email:", font=("Arial", 12), bg="#e6f2ff").pack(pady=5)
email_entry = tk.Entry(root, width=30)
email_entry.pack()

# Submit Button
tk.Button(root, text="Submit", font=("Arial", 12), bg="green", fg="white", command=submit_action).pack(pady=20)

# Exit Button
tk.Button(root, text="Exit", font=("Arial", 12), bg="red", fg="white", command=root.destroy).pack()

# Run the application
root.mainloop()
    `,
    description: "",
  },
  {
    id: 8,
    title: "Round Robin",
    language: "C++",
    code: `
#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n, quantum;
    cout << "Enter number of processes: ";
    cin >> n;

    vector<int> bt(n), rem_bt(n), wt(n, 0), tat(n, 0);

    cout << "Enter Burst Time for each process:\n";
    for (int i = 0; i < n; i++) {
        cout << "P" << i + 1 << ": ";
        cin >> bt[i];
        rem_bt[i] = bt[i]; // Remaining burst time initially same
    }

    cout << "Enter Time Quantum: ";
    cin >> quantum;

    int t = 0; // Current time

    // Loop until all processes are done
    while (true) {
        bool done = true;

        for (int i = 0; i < n; i++) {
            if (rem_bt[i] > 0) {
                done = false; // At least one process is left

                if (rem_bt[i] > quantum) {
                    // Process executes for quantum time
                    t += quantum;
                    rem_bt[i] -= quantum;
                } else {
                    // Process finishes in less than one quantum
                    t += rem_bt[i];
                    wt[i] = t - bt[i];  // Waiting time = current time - burst time
                    rem_bt[i] = 0;
                }
            }
        }

        if (done)
            break;
    }

    // Calculate Turnaround Time
    for (int i = 0; i < n; i++)
        tat[i] = bt[i] + wt[i];

    // Display results
    cout << "\nProcess\tBurst Time\tWaiting Time\tTurnaround Time\n";
    float totalWT = 0, totalTAT = 0;
    for (int i = 0; i < n; i++) {
        cout << "P" << i + 1 << "\t" << bt[i] << "\t\t" << wt[i]
             << "\t\t" << tat[i] << endl;
        totalWT += wt[i];
        totalTAT += tat[i];
    }

    cout << "\nAverage Waiting Time = " << totalWT / n;
    cout << "\nAverage Turnaround Time = " << totalTAT / n << endl;

    return 0;
}
    `,
    description: "",
  },
  {
    id: 9,
    title: "Shortest Job First",
    language: "C++",
    code: `
#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

struct Process {
    int id;      // Process ID
    int bt;      // Burst Time
    int wt;      // Waiting Time
    int tat;     // Turnaround Time
};

int main() {
    int n;
    cout << "Enter number of processes: ";
    cin >> n;

    vector<Process> p(n);

    cout << "Enter Burst Time for each process:\n";
    for (int i = 0; i < n; i++) {
        p[i].id = i + 1;
        cout << "P" << i + 1 << ": ";
        cin >> p[i].bt;
    }

    // Sort processes according to Burst Time (Shortest Job First)
    sort(p.begin(), p.end(), [](Process a, Process b) {
        return a.bt < b.bt;
    });

    // Calculate Waiting Time
    p[0].wt = 0;
    for (int i = 1; i < n; i++) {
        p[i].wt = 0;
        for (int j = 0; j < i; j++)
            p[i].wt += p[j].bt;
    }

    // Calculate Turnaround Time
    for (int i = 0; i < n; i++)
        p[i].tat = p[i].bt + p[i].wt;

    // Display results
    float totalWT = 0, totalTAT = 0;
    cout << "\nProcess\tBurst Time\tWaiting Time\tTurnaround Time\n";
    for (int i = 0; i < n; i++) {
        cout << "P" << p[i].id << "\t" << p[i].bt << "\t\t" 
             << p[i].wt << "\t\t" << p[i].tat << endl;
        totalWT += p[i].wt;
        totalTAT += p[i].tat;
    }

    cout << "\nAverage Waiting Time = " << totalWT / n;
    cout << "\nAverage Turnaround Time = " << totalTAT / n << endl;

    return 0;
}
    `,
    description: "",
  },
];

// const data =
// {
//     "projects": [
//         {
//             "title": "Landing Page",
//             "type": "web_design",
//             "img": "image.jpg",
//             "description": "This is a landing page to display developer's skills and projects. The page is built using HTML, CSS, and JavaScript. It features a responsive design, a contact form, and links to the developer's GitHub profile.",
//             "href": "#"
//         },
//         {
//             "title": "React Application",
//             "type": "react",
//             "img": "cat.jpg",
//             "description": "This is a react app to display developer's skills. It features a responsive design, a contact form, and links to the developer's GitHub profile.",
//             "href": "#"
//         },
//         {
//             "title": "React Application 2",
//             "type": "react",
//             "img": "image2.jpg",
//             "description": "This is a portfolio app built with React to showcase developer's projects. It uses reusable components and hooks, features a responsive layout, a project filter, and links to the developer's GitHub profile.",
//             "href": "#"
//         },
//         {
//             "title": "Angular Application",
//             "type": "angular",
//             "img": "image3.jpg",
//             "description": "This is a single-page application built with Angular to present developer's skills and experience. It features modular components, client-side routing, a contact form, and links to the developer's GitHub profile.",
//             "href": "#"
//         },
//         {
//             "title": "Angular Application 2",
//             "type": "angular",
//             "img": "image4.jpg",
//             "description": "This is an Angular dashboard that lists developer's projects with search and sorting. It is built with TypeScript, has a responsive design, and includes links to the developer's GitHub profile.",
//             "href": "#"
//         }
//     ]
// };

displayProjects();

async function displayProjects() {
    const data = await getProjectsData();
    if (data) {
        renderProjectCards(data.projects);
    }
    addSearchListener();

    async function getProjectsData() {
        // mock server endpoints
        // https://www.npoint.io/docs/9c4941013c51e080ac92
        // https://api.npoint.io/9c4941013c51e080ac92
        // https://dummyjson.com/c/c510-3610-4ee1-8e7e
        try {
            const result = await fetch('https://api.npoint.io/9c4941013c51e080ac92');
            if (!result.ok) {
                return null;
            }
            const data = await result.json();
            if (data) {
                return data;
            }
        } catch (error) {
            console.log(error);
            return null;
        }
    }

    function addSearchListener() {
        const searchInput = document.querySelector('#search-input');
        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                const query = e.target.value;
                renderProjectCards(
                    data.projects.filter(
                        (project) =>
                            project?.title.toLowerCase().includes(query.toLowerCase()) ||
                            project?.description.toLowerCase().includes(query.toLowerCase())
                    )
                );
            });
        }
    }

    function renderProjectCards(projectsData) {
        const projectsContainer = document.querySelector('.projects');
        if (!projectsContainer) {
            return;
        }
        projectsContainer.innerHTML = '';
        if (!projectsData || !projectsData.length) {
            projectsContainer.append(createElement('p', { content: 'There are no project found' }));
            return;
        }
        projectsData.forEach((project) => {
            const projectCard = createProjectCard(project);
            if (projectCard) {
                projectsContainer.appendChild(projectCard);
            } else {
                console.log('Error');
            }
        });

        function createProjectCard(project) {
            const { title, type, img, description, href } = project;
            if (!title || !type || !img || !description || !href) {
                return null;
            }

            const imgElement = createElement('img', {
                classList: 'project-card-image',
                attrs: {
                    src: img,
                    alt: `The preview of the project ${project.title}`,
                },
            });
            const badge = createElement('div', {
                classList: ['project-card-badge-container', getBadgeClass(type)],
                content: createElement('h3', {
                    classList: 'project-card-badge',
                    content: capitalizeBadge(type),
                }),
            });
            const titleElement = createElement('h2', {
                content: title,
                classList: 'project-card-title',
            });
            const descriptionElement = createElement('p', {
                content: description,
                classList: 'project-card-description',
            });
            const anchor = createElement('a', {
                content: 'View Project',
                classList: ['project-card-link', 'btn-link'],
                attrs: { href },
            });

            const projectCard = createElement('article', {
                content: [imgElement, badge, titleElement, descriptionElement, anchor],
                classList: 'project-card',
            });

            return projectCard;

            function capitalizeBadge(badge) {
                let words = badge.split('_');
                words = words.map((word) => capitalize(word));
                return words.join(' ');
            }
            function getBadgeClass(projectType) {
                switch (projectType) {
                    case 'react':
                        return 'project-card-badge-container__react';
                    case 'angular':
                        return 'project-card-badge-container__angular';
                    case 'web_design':
                    default:
                        return '';
                }
            }
        }

        function createElement(tag, { content, classList, attrs } = {}) {
            if (!tag || typeof tag !== 'string') {
                return null;
            }
            const element = document.createElement(tag);
            if (content) {
                if (Array.isArray(content)) {
                    element.append(...content);
                } else {
                    element.append(content);
                }
            }
            if (classList) {
                if (Array.isArray(classList)) {
                    element.classList.add(...classList.filter((classItem) => !!classItem));
                } else if (typeof classList === 'string') {
                    element.classList.add(classList);
                }
            }
            if (attrs) {
                for (key in attrs) {
                    element[key] = attrs[key];
                }
            }
            return element;
        }
    }

    function capitalize(text) {
        if (typeof text !== 'string') {
            return '';
        }
        if (text.length === 1) {
            return text;
        }
        return text[0].toUpperCase() + text.slice(1);
    }
}

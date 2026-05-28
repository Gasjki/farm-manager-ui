<?php

declare(strict_types=1);

namespace App\AcmeDomain\Controller;

use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

class HireDriverController extends AbstractController
{
    #[Route('/hire-driver', name: 'hire_driver', methods: ['GET'])]
    public function index(): Response
    {
        return $this->render('AcmeDomain/hire-driver/index.html.twig');
    }
}

